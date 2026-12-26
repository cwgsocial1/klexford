import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import test from 'node:test';
import { PGlite } from '@electric-sql/pglite';

// A fresh PostgreSQL instance runs the actual migrations and policies. These
// fixtures supply only the Supabase-managed relations and request identity.
const infrastructure = `
  create role anon;
  create role authenticated;
  create role service_role bypassrls;
  create schema auth;
  create schema storage;
  grant usage on schema auth,storage to anon,authenticated,service_role;
  alter default privileges in schema public grant all on tables to anon,authenticated,service_role;
  alter default privileges in schema public grant all on functions to anon,authenticated,service_role;
  create function auth.uid() returns uuid stable language sql as $$
    select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid;
  $$;
  create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb, email_confirmed_at timestamptz);
  create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects (id uuid primary key default gen_random_uuid(), bucket_id text, name text, unique(bucket_id,name));
  alter table storage.objects enable row level security;
  grant select,insert,update,delete on storage.objects to anon,authenticated;
`;
const migrations = new URL('../migrations/', import.meta.url);
const uuid = n => '10000000-0000-4000-8000-' + String(n).padStart(12, '0');
const admin = uuid(1), alice = uuid(2), bob = uuid(3);
const cover = alice + '/cover.webp', replacement = alice + '/replacement.png';
const work = uuid(101), quote = uuid(102), invoice = uuid(201);
const grants = ['work.manage', 'testimonials.manage', 'invoices.manage', 'inquiries.manage'];
const legacyBank = {
  bank_name: 'Existing bank', account_name: 'Existing account', account_number: '00012345',
  payment_url: 'https://payments.example.test/invoice',
};
const paymentMethods = {
  bank_currency: 'GBP', bank_instructions: 'Include the invoice reference.',
  crypto_coin: 'USDC', crypto_network: 'Polygon', crypto_address: 'test-wallet',
  crypto_instructions: 'Use the listed network.',
};
const newObject = "insert into storage.objects(bucket_id,name) values ('portfolio-media',$1)";
const intake = "select record_inquiry($1,'project','Client','client@example.test',$2,'test-source')";
const insertUser = 'insert into auth.users(id,email,raw_user_meta_data) values($1,$2,$3)';

test('workspace database authorization', async t => {
  const db = new PGlite();
  t.after(() => db.close());
  const rows = async (sql, args = []) => (await db.query(sql, args)).rows;
  const count = async (sql, args) => (await rows(sql, args)).length;
  const value = async (sql, args) => Object.values((await rows(sql, args))[0])[0];
  const denied = (sql, args, code = '42501') => assert.rejects(() => rows(sql, args), error => error.code === code);
  const as = async (role, id = '') => {
    await db.exec('reset role');
    await rows("select set_config('request.jwt.claim.sub',$1,false)", [id]);
    await db.exec('set role ' + role);
  };

  await db.exec(infrastructure);
  await rows(insertUser, [admin, 'admin@example.test', { role: 'admin' }]);
  const [initial, ...upgrades] = (await readdir(migrations)).filter(file => file.endsWith('.sql')).sort();
  await db.exec(await readFile(new URL(initial, migrations), 'utf8'));
  const existingWork = uuid(100);
  await rows(`insert into portfolio_work(id,author_id,title,summary,status,created_at)
    values($1,$2,'Existing project','Original copy','published','2024-01-01')`, [existingWork, admin]);
  // Upgrade a previously configured agency without guessing its bank currency.
  await rows('update payment_settings set bank_name=$1, account_name=$2, account_number=$3, payment_url=$4 where id=1',
    [legacyBank.bank_name, legacyBank.account_name, legacyBank.account_number, legacyBank.payment_url]);
  const legacyExpert = uuid(4);
  await rows(insertUser, [legacyExpert, 'legacy@example.test', { display_name: 'Legacy Specialist' }]);
  await rows('update auth.users set email_confirmed_at=now() where id=$1', [legacyExpert]);
  await rows('update profiles set active=true where id=$1', [legacyExpert]);
  for (const file of upgrades) {
    await db.exec(await readFile(new URL(file, migrations), 'utf8'));
  }

  await t.test('backfills verified, explicitly named legacy experts without exposing private profile fields', async () => {
    await as('anon');
    assert.deepEqual(await rows('select * from list_team_experts()'), [
      { display_name: 'Legacy Specialist', specialty: '', bio: '', portfolio_url: '', portrait: null },
    ]);
    await denied("select save_expert_portrait('/9j/AA==')");
    await as('authenticated', legacyExpert);
    await rows("select save_expert_name('Legacy Specialist', '  Ada Okafor  ')");
    await denied("select save_expert_name('Legacy Specialist', 'Stale')", [], 'P0001');
    for (const name of ['   ', 'a@example.test', 'a'.repeat(161)]) {
      await denied("select save_expert_name('Ada Okafor', $1)", [name], '22023');
    }
    await as('anon');
    assert.equal(await value('select display_name from list_team_experts()'), 'Ada Okafor');
    await denied("select save_expert_name('Ada Okafor', 'Changed')");
    await as('authenticated', legacyExpert);
    await rows("select save_expert_bio('', 'Updated public bio')");
    await denied("select save_expert_bio('', 'Stale edit')", [], 'P0001');
    await denied("select save_expert_bio('Updated public bio', repeat('a',601))", [], '23514');
    await as('anon');
    assert.equal(await value('select bio from list_team_experts()'), 'Updated public bio');
    await denied("select save_expert_bio('Updated public bio','')");
    await as('authenticated', legacyExpert);
    await rows("select save_expert_bio('Updated public bio','')");
    await rows("select save_expert_portrait('/9j/AA==')");
    await rows("select save_expert_portrait('/9j/AQ==')");
    await as('authenticated', admin);
    await denied("select save_expert_portrait('/9j/AA==')");
    await as('anon');
    assert.equal(await value('select portrait from list_team_experts()'), '/9j/AQ==');
    await denied('select * from profiles');
    await db.exec('reset role');
    await rows('delete from auth.users where id=$1', [legacyExpert]);
  });

  await t.test('provisions inactive experts and restricts all profile mutations to administrators', async () => {
    for (const [id, name] of [[alice, 'Alice'], [bob, 'Bob']]) {
      await rows(insertUser, [id, name.toLowerCase() + '@example.test', { display_name: name, role: 'admin', permissions: ['work.publish'] }]);
    }
    assert.equal(await value("select count(*) from profiles where role='expert' and not active and permissions='{}'"), 3);
    await rows("update profiles set role='admin', active=true where id=$1", [admin]);
    await rows("update auth.users set email='other@example.test' where id=$1", [alice]);
    assert.equal(await value('select email from profiles where id=$1', [alice]), 'other@example.test');

    await as('authenticated', alice);
    await denied("select save_expert_name('Alice', 'Changed')", [], 'P0001');
    await as('authenticated', admin);
    assert.equal(await count('update profiles set active=true,permissions=$1 where id<>$2 returning id', [grants, admin]), 2);
    assert.equal(await count('update profiles set active=false where id=$1 returning id', [admin]), 0);
    await denied("update profiles set role='admin' where id=$1", [alice]);
    await denied('delete from profiles where id=$1', [admin]);

    await as('authenticated', alice);
    assert.equal(await count('select id from profiles'), 1);
    await denied("select save_expert_name('Bob', 'Changed')", [], 'P0001');
    assert.equal(await count("update profiles set permissions=array['work.publish'] returning id"), 0);
    await denied('truncate table public.portfolio_work');
    await denied('truncate table public.testimonials');
    await denied('delete from auth.users where id=$1', [alice]);
  });

  await t.test('portfolio video drafts, publishing, replacement and removal respect ownership', async () => {
    const id = uuid(990), clip = alice + '/demo.mp4', next = alice + '/next.webm';
    const upload = "insert into storage.objects(bucket_id,name) values ('portfolio-videos',$1)";
    const attach = "insert into portfolio_work(id,title,summary,video_path) values ($1,'Video','Project description',$2)";
    const read = "select name from storage.objects where bucket_id='portfolio-videos' and name=$1";
    const remove = "delete from storage.objects where bucket_id='portfolio-videos' and name=$1 returning name";
    await as('authenticated', alice);
    await denied(attach, [id,clip], '23514');
    await denied(upload, [bob + '/demo.mp4']);
    await denied(upload, [alice + '/demo.exe']);
    await rows(upload, [clip]);
    await rows(attach, [id,clip]);
    await denied("update portfolio_work set status='published' where id=$1", [id]);
    assert.equal(await count(remove,[clip]),0);
    await as('authenticated', bob);
    assert.equal(await count(read,[clip]),0);
    await as('anon');
    assert.equal(await count(read,[clip]),0);
    await as('authenticated', admin);
    assert.equal(await count(read,[clip]),1);
    await rows("update portfolio_work set status='published' where id=$1",[id]);
    await as('anon');
    assert.equal(await count(read,[clip]),1);
    await as('authenticated', admin);
    await rows(upload,[next]);
    await rows('update portfolio_work set video_path=$1 where id=$2',[next,id]);
    assert.equal(await count(remove,[clip]),1);
    await rows('update portfolio_work set video_path=null where id=$1',[id]);
    assert.equal(await count(remove,[next]),1);
    assert.equal(await value('select title from portfolio_work where id=$1',[id]),'Video');
    await rows('delete from portfolio_work where id=$1',[id]);
  });

  await t.test('portfolio thumbnails follow Drive and uploaded video publication', async () => {
    const id = uuid(994), thumb = alice + '/still.jpg', film = alice + '/reel.mp4';
    const url = 'https://drive.google.com/file/d/1234567890abc/preview';
    const upload = "insert into storage.objects(bucket_id,name) values ('portfolio-thumbnails',$1)";
    const read = "select name from storage.objects where bucket_id='portfolio-thumbnails' and name=$1";
    const attach = "insert into portfolio_work(id,title,summary,drive_url,thumbnail_path) values ($1,'Reel','Description',$2,$3)";
    await as('authenticated', alice);
    await denied(upload,[bob+'/other.jpg']);
    await denied(attach,[id,url,thumb],'23514');
    await rows(upload,[thumb]);
    await denied(attach,[id,'https://example.org',thumb],'23514');
    await denied(attach,[id,null,thumb],'23514');
    await rows(attach,[id,url,thumb]);
    await as('authenticated',bob);
    assert.equal(await count(read,[thumb]),0);
    await as('anon');
    assert.equal(await count(read,[thumb]),0);
    await as('authenticated',admin);
    await rows("update portfolio_work set status='published' where id=$1",[id]);
    await as('anon');
    assert.equal(await count(read,[thumb]),1);
    await as('authenticated',admin);
    await rows("insert into storage.objects(bucket_id,name) values ('portfolio-videos',$1)",[film]);
    await denied('update portfolio_work set video_path=$1 where id=$2',[film,id],'23514');
    await rows('update portfolio_work set video_path=$1,drive_url=null where id=$2',[film,id]);
    assert.equal(await count("delete from storage.objects where name=$1 returning id",[thumb]),0);
    await rows("update portfolio_work set thumbnail_path=null where id=$1",[id]);
    assert.equal(await count("delete from storage.objects where name=$1 returning id",[thumb]),1);
    await rows("delete from portfolio_work where id=$1",[id]);
    await rows("delete from storage.objects where name=$1",[film]);
  });

  await t.test('expert and admin testimonial media remain private until publication', async () => {
    const id = uuid(997), book = alice + '/book.jpg', film = alice + '/clip.mp4';
    const link = 'https://drive.google.com/file/d/abc123456789/preview';
    const upload = 'insert into storage.objects(bucket_id,name) values ($1,$2)';
    const media = 'select name from storage.objects where name in ($1,$2)';
    await as('authenticated', alice);
    await denied(upload,['testimonial-covers',bob+'/bad.jpg']);
    await denied(upload,['testimonial-videos',alice+'/bad.exe']);
    const thumb = alice + '/preview.webp';
    await denied(upload,['testimonial-thumbnails',bob+'/bad.jpg']);
    await rows(upload,['testimonial-thumbnails',thumb]);
    await rows(upload,['testimonial-covers',book]);
    await rows(upload,['testimonial-videos',film]);
    await rows("insert into testimonials(id,client_name,quote,video_path,cover_path) values ($1,'Author','',$2,$3)",[id,film,book]);
    await rows('update testimonials set thumbnail_path=$1 where id=$2',[thumb,id]);
    await denied("update testimonials set video_path=null,quote='text' where id=$1",[id],'23514');
    assert.equal(await count('delete from storage.objects where name=$1 returning id',[thumb]),0);
    await denied("update testimonials set drive_url=$1 where id=$2",[link,id],'23514');
    await denied("update testimonials set video_path=null,drive_url='https://example.org' where id=$1",[id],'23514');
    await denied("update testimonials set status='published' where id=$1",[id]);
    await as('authenticated',bob);
    assert.equal(await count(media,[book,film]),0);
    assert.equal(await count(media,[thumb,film]),0);
    await as('anon');
    assert.equal(await count(media,[book,film]),0);
    assert.equal(await count(media,[thumb,film]),0);
    await as('authenticated',admin);
    await rows("update testimonials set status='published' where id=$1",[id]);
    await as('anon');
    assert.equal(await count(media,[book,film]),2);
    assert.equal(await count(media,[thumb,film]),2);
    await as('authenticated',admin);
    await rows("update testimonials set video_path=null,drive_url=$1 where id=$2",[link,id]);
    assert.equal(await count('delete from storage.objects where name=$1 returning id',[book]),0);
    await as('anon');
    assert.equal(await value('select drive_url from testimonials where id=$1',[id]),link);
    assert.equal(await count(media,[book,film]),1);
    await as('authenticated',admin);
    await rows('delete from testimonials where id=$1',[id]);
    assert.equal(await count('delete from storage.objects where name=$1 returning id',[thumb]),1);
    assert.equal(await count('delete from storage.objects where name in ($1,$2) returning id',[book,film]),2);
  });

  await t.test('imports the six original studies and lets admins edit, unpublish and replace their covers', async () => {
    await as('anon');
    const projects = await rows('select * from portfolio_work order by created_at desc');
    assert.deepEqual(projects.map(row => row.legacy_slug), [
      null, 'debut-novel-launch-campaign', 'author-website-newsletter', 'cleaning-company-booking-crm',
      'non-fiction-cover-interior', 'local-clinic-seo-ads', 'coach-brand-identity',
    ]);
    assert.equal(projects[0].id, existingWork);
    assert.equal(projects[0].summary, 'Original copy');
    assert.equal(projects[0].author_id, admin);
    for (const project of projects.slice(1)) {
      assert.equal(project.author_id, null);
      assert.equal(project.status, 'published');
      assert.ok(project.goal && project.handover && project.service_path);
      assert.equal(project.scope.length, 3);
      assert.match(project.cover_asset, /^\/images\/.+\.jpg$/);
    }
    const { id, legacy_slug } = projects[1];
    const newCover = admin + '/revised-cover.webp';
    await as('authenticated', admin);
    await rows('update profiles set permissions=$1 where id=$2', [[...grants, 'work.publish'], alice]);
    await as('authenticated', alice);
    assert.equal(await count("update portfolio_work set goal='Other' where id=$1 returning id", [id]), 0);
    assert.equal(await count('delete from portfolio_work where id=$1 returning id', [id]), 0);
    await denied("insert into portfolio_work(legacy_slug,title,summary) values ('new','Title','Summary')");

    await as('authenticated', admin);
    await denied("update portfolio_work set legacy_slug='new' where id=$1", [id]);
    await denied("update portfolio_work set service_path='//elsewhere.test/a' where id=$1", [id], '23514');
    await rows(newObject, [newCover]);
    await rows(`update portfolio_work set title='Revised example', summary='Edited summary',
      goal='Revised goal', scope=array['New task'], handover='Revised handover',
      service_path='/branding-creative', cover_asset=null, image_path=$1 where id=$2`, [newCover, id]);
    await as('anon');
    assert.deepEqual(await rows(`select title,summary,goal,scope,handover,service_path,cover_asset,image_path
      from portfolio_work where legacy_slug=$1`, [legacy_slug]), [{
      title:'Revised example', summary:'Edited summary', goal:'Revised goal', scope:['New task'],
      handover:'Revised handover', service_path:'/branding-creative', cover_asset:null, image_path:newCover,
    }]);
    assert.equal(await count('select id from storage.objects where name=$1', [newCover]), 1);
    await as('authenticated', admin);
    await rows("update portfolio_work set status='draft',image_path=null where id=$1", [id]);
    await as('anon');
    assert.equal(await count('select id from portfolio_work where legacy_slug=$1', [legacy_slug]), 0);
    assert.equal(await count('select id from storage.objects where name=$1', [newCover]), 0);
    await as('authenticated', admin);
    assert.equal(await count('select id from portfolio_work where id=$1', [id]), 1);
    assert.equal(await count('delete from portfolio_work where id=$1 returning id', [id]), 1);
    assert.equal(await count('delete from storage.objects where name=$1 returning id', [newCover]), 1);
    await rows('update profiles set permissions=$1 where id=$2', [grants, alice]);
    await as('authenticated', alice);
  });

  await t.test('isolates drafts and enforces separate publication and media permissions', async () => {
    await rows(newObject, [cover]);
    await denied(newObject, [bob + '/cover.png']);
    await rows("insert into portfolio_work(id,title,summary,image_path) values ($1,'Work','Summary',$2)", [work, cover]);
    await rows("insert into testimonials(id,client_name,quote) values ($1,'Client','Quote')", [quote]);
    await denied("insert into portfolio_work(author_id,title,summary) values ($1,'Work','Summary')", [bob]);
    await denied("insert into portfolio_work(title,summary,image_path) values ('Work','Summary',$1)", [alice + '/missing.webp'], '23514');
    assert.equal(await count('delete from storage.objects where name=$1 returning id', [cover]), 0);
    assert.equal(await count("update storage.objects set name='other.png' returning id"), 0);
    await denied("update portfolio_work set status='published' where id=$1", [work]);
    await denied("update testimonials set status='published' where id=$1", [quote]);

    for (const [role, id] of [['anon', ''], ['authenticated', bob]]) {
      await as(role, id);
      assert.equal(await count('select id from portfolio_work where id=$1', [work]), 0);
      assert.equal(await count('select id from testimonials'), 0);
      assert.equal(await count('select id from storage.objects'), 0);
    }
    await as('authenticated', admin);
    await rows('update profiles set permissions=$1 where id=$2', [[...grants, 'work.publish', 'testimonials.publish'], alice]);
    await as('authenticated', alice);
    assert.equal(await count("update portfolio_work set status='published' returning id"), 1);
    assert.equal(await count("update testimonials set status='published' returning id"), 1);
    await as('anon');
    assert.equal(await count('select id from portfolio_work where id=$1', [work]), 1);
    assert.equal(await count('select id from testimonials'), 1);
    assert.equal(await count('select id from storage.objects'), 1);
    await denied('select * from profiles');

    await as('authenticated', admin);
    await rows('update profiles set permissions=$1 where id=$2', [grants, alice]);
    for (const user of [alice, bob]) {
      await as('authenticated', user);
      assert.equal(await count("update portfolio_work set status='draft' returning id"), 0);
      assert.equal(await count("update testimonials set quote='changed' returning id"), 0);
      assert.equal(await count('delete from testimonials returning id'), 0);
      assert.equal(await count('delete from storage.objects returning id'), 0);
    }

    await as('authenticated', admin);
    await rows(newObject, [replacement]);
    assert.equal(await count("update portfolio_work set status='draft',image_path=$1 where id=$2 returning id", [replacement, work]), 1);
    assert.equal(await count('delete from storage.objects where name=$1 returning id', [cover]), 1);
    assert.equal(await count('delete from storage.objects where name=$1 returning id', [replacement]), 0);
    await as('anon');
    assert.equal(await count('select id from storage.objects'), 0);
    await as('authenticated', bob);
    assert.equal(await count('select id from storage.objects'), 0);
    await as('authenticated', alice);
    assert.equal(await count('delete from portfolio_work where id=$1 returning id', [work]), 1);
    assert.equal(await count('delete from storage.objects where name=$1 returning id', [replacement]), 1);
  });

  await t.test('restricts billing, payment settings and issued invoice links', async () => {
    await as('authenticated', admin);
    assert.deepEqual(await rows('select bank_name,account_name,account_number,payment_url,bank_currency,crypto_coin from payment_settings'),
      [{ ...legacyBank, bank_currency: '', crypto_coin: '' }]);
    await denied("update payment_settings set bank_currency='dollars'", [], '23514');
    await denied("update payment_settings set crypto_coin='USDC' where id=1", [], '23514');
    const paymentEdit = 'update payment_settings set bank_currency=$1,bank_instructions=$2,crypto_coin=$3,crypto_network=$4,crypto_address=$5,crypto_instructions=$6 where id=1 returning id';
    const paymentValues = [paymentMethods.bank_currency, paymentMethods.bank_instructions, paymentMethods.crypto_coin,
      paymentMethods.crypto_network, paymentMethods.crypto_address, paymentMethods.crypto_instructions];
    assert.equal(await count(paymentEdit, paymentValues), 1);
    assert.equal(await value("select ceo_bio from site_settings"), '');
    await rows("update site_settings set ceo_bio='First bio'");
    await rows("update site_settings set ceo_bio='Revised bio'");
    await denied("update site_settings set ceo_bio=repeat('x',1201)", [], '23514');
    await as('anon');
    assert.equal(await value("select ceo_bio from site_settings"), 'Revised bio');
    await denied("update site_settings set ceo_bio='Anonymous'");
    await as('authenticated', alice);
    assert.equal(await count("update site_settings set ceo_bio='Expert' returning id"), 0);
    await as('authenticated', admin);
    await rows("update site_settings set ceo_bio=''");
    assert.equal(await value("select ceo_bio from site_settings"), '');
    await rows("update site_settings set agency_name='Team' where id=true");
    await as('authenticated', alice);
    assert.equal(await count('select * from payment_settings'), 0);
    assert.equal(await count(paymentEdit, paymentValues), 0);
    assert.equal(await count("update site_settings set agency_name='Other' returning id"), 0);
    const items = JSON.stringify([{ description: 'Work', qty: 1, rate: 10 }]);
    const [receipt] = await rows(`
      insert into invoices(id,client_name,client_email,items,due_date)
      values ($1,'Client','client@example.test',$2,current_date+2) returning number,owner_name,share_token
    `, [invoice, items]);
    assert.equal(receipt.owner_name, 'Alice');
    await as('anon');
    assert.equal(await value('select get_shared_invoice($1)', [receipt.share_token]), null);
    await denied('select crypto_address from payment_settings');
    await denied('select * from invoices');
    await as('authenticated', bob);
    assert.equal(await count('select id from invoices'), 0);
    assert.equal(await count('select * from get_invoice_balances()'), 0);
    await as('authenticated', alice);
    await denied("update invoices set status='paid' where id=$1", [invoice]);
    await rows("update invoices set status='sent' where id=$1", [invoice]);
    assert.equal(await count('delete from invoices returning id'), 0);
    const balances = () => rows('select * from get_invoice_balances()');
    assert.deepEqual(await balances(), [{ currency: 'USD', paid: '0', outstanding: '10.00', overdue: '0' }]);
    await rows("update invoices set issue_date=current_date-3,due_date=current_date-1,tax_rate=5,discount=2 where id=$1", [invoice]);
    assert.deepEqual(await balances(), [{ currency: 'USD', paid: '0', outstanding: '0', overdue: '8.40' }]);
    await as('anon');
    await denied('select * from get_invoice_balances()');
    assert.equal(await value('select get_shared_invoice($1)', [invoice]), null);
    const shared = await value('select get_shared_invoice($1)', [receipt.share_token]);
    assert.equal(shared.invoice.number, receipt.number);
    assert.equal(shared.invoice.share_token, undefined);
    assert.deepEqual(shared.settings, { ...legacyBank, ...paymentMethods });
    await as('authenticated', admin);
    await rows("update invoices set status='cancelled' where id=$1", [invoice]);
    await as('anon');
    assert.equal(await value('select get_shared_invoice($1)', [receipt.share_token]), null);
    await as('authenticated', admin);
    await rows("update invoices set status='sent' where id=$1", [invoice]);
    await rows("update payment_settings set crypto_coin='',crypto_network='',crypto_address='',crypto_instructions='' where id=1");
    const cleared = await value('select get_shared_invoice($1)', [receipt.share_token]);
    assert.equal(cleared.settings.crypto_address, '');
    assert.equal(cleared.invoice.currency, 'USD');
    assert.equal(cleared.settings.bank_currency, 'GBP');
    assert.ok(await value("update invoices set status='paid' where id=$1 returning paid_at", [invoice]));
    assert.deepEqual(await balances(), [{ currency: 'USD', paid: '8.40', outstanding: '0', overdue: '0' }]);
    assert.equal(await count("update invoices set status='sent' returning id"), 0);
    assert.equal(await count('delete from invoices returning id'), 0);
  });

  await t.test('limits public intake to the service role, handles retries and respects immediate revocation', async () => {
    const registration = uuid(601), legacyInquiry = uuid(602);
    await as('service_role');
    for (const [id,details] of [[registration, { expertRegistration: 'true' }], [legacyInquiry, { experience: 'Private inquiry' }]]) {
      const name = id === registration ? 'z'.repeat(160) : 'Legacy name';
      assert.equal(await value("select record_inquiry($1,'expert',$2,'expert@example.test',$3,'registration-source')",[id,name,details]), 'created');
    }
    await as('authenticated',alice);
    assert.equal(await count('select id from inquiries where id=$1',[registration]),0);
    assert.equal(await count("update inquiries set status='contacted' where id=$1 returning id",[registration]),0);
    assert.equal(await count("update inquiries set status='contacted' where id=$1 returning id",[legacyInquiry]),1);
    await as('authenticated',admin);
    assert.equal(await count("update inquiries set status='contacted' where id=$1 returning id",[registration]),1);

    const request = [uuid(401), '{"message":"hello"}'];
    await as('anon');
    await denied(intake, request);
    await as('authenticated', alice);
    await denied(intake, request);
    await as('service_role');
    assert.equal(await value(intake, request), 'created');
    assert.equal(await value(intake, request), 'duplicate');
    assert.equal(await value(intake, [uuid(401), '{}']), 'conflict');
    for (let i = 1; i < 12; i++) {
      assert.equal(await value(intake, [uuid(401 + i), '{}']), 'created');
    }
    assert.equal(await value(intake, [uuid(450), '{}']), 'limited');
    await as('authenticated', alice);
    assert.equal(await count("update inquiries set status='contacted' where id=$1 returning id", [uuid(401)]), 1);
    await as('authenticated', admin);
    assert.equal(await count('update profiles set active=false,removed=true where id=$1 returning id', [alice]), 1);
    assert.ok(await count('select id from invoices where owner_id=$1', [alice]));
    assert.equal(await count('select id from testimonials where id=$1', [quote]), 1);
    await denied('update profiles set active=true where id=$1', [alice], '23514');
    assert.equal(await count('update profiles set active=false,removed=true where id=$1 returning id', [admin]), 0);
    await as('authenticated', alice);
    assert.equal(await count('select id from inquiries'), 0);
    assert.equal(await count('select id from invoices'), 0);
    await denied("insert into testimonials(quote,client_name) values ('Quote','Client')");
    await denied(newObject, [cover]);
  });


  await t.test('requires administrator approval for the directory and workspace features', async () => {
    const applicant = uuid(5), noName = uuid(6), invited = uuid(7);
    const signUp = {
      expert_registration: true, display_name: 'Indigo Writer', specialty: 'Publishing',
      bio: 'I edit fiction.', portfolio_url: 'https://example.test/work',
      availability: 'Private scheduling notes', time_zone: 'Africa/Lagos',
      role: 'admin', active: true, permissions: grants, email_verified: true,
    };
    const listing = {
      display_name: signUp.display_name, specialty: signUp.specialty, bio: signUp.bio,
      portfolio_url: signUp.portfolio_url, portrait: null,
    };
    const directory = () => rows('select * from list_team_experts()');
    const visible = async name => (await directory()).some(row => row.display_name === name);
    await db.exec('reset role');
    await rows(insertUser, [applicant, 'applicant@example.test', signUp]);
    await rows(insertUser, [noName, 'private-label@example.test', { expert_registration: true, portfolio_url: 'javascript:bad()' }]);
    await rows(insertUser, [invited, 'invited@example.test', { display_name: 'Invited Specialist' }]);
    await rows('update auth.users set email_confirmed_at=now() where id = any($1::uuid[])', [[applicant,noName]]);
    await as('authenticated',applicant);
    const [profile] = await rows('select * from profiles where id=$1',[applicant]);
    assert.deepEqual([profile.role, profile.active, profile.permissions], ['expert', false, []]);
    assert.deepEqual([profile.expert_registration,profile.email_verified,profile.availability,profile.time_zone],
      [true,true,signUp.availability,signUp.time_zone]);
    assert.equal(await visible(signUp.display_name), false);
    await denied("update profiles set has_directory_name=true,email_verified=true where id=$1",[applicant]);
    assert.equal(await count("update profiles set active=true, specialty='changed' where id=$1 returning id",[applicant]),0);
    await denied("insert into portfolio_work(title,summary) values ('Blocked','Pending')");
    await denied("insert into testimonials(quote,client_name) values ('Blocked','Pending')");
    await denied(newObject,[applicant+'/pending.webp']);
    await as('anon');
    assert.equal(await visible(signUp.display_name), false);
    await as('authenticated',admin);
    const privateNames = await rows('select has_directory_name,portfolio_url from profiles where id=$1',[noName]);
    assert.deepEqual(privateNames,[{ has_directory_name:false, portfolio_url:'' }]);
    await rows('update profiles set active=true where id=any($1::uuid[])',[[applicant,noName,invited]]);
    await as('anon');
    assert.deepEqual((await directory()).find(row => row.display_name===signUp.display_name),listing);
    assert.equal(await visible('private-label'), false);
    assert.equal(await visible('Invited Specialist'), false);
    await as('authenticated',noName);
    assert.equal(await count('update profiles set has_directory_name=true where id=$1 returning id',[noName]),0);
    await as('authenticated',admin);
    await denied('update profiles set email_verified=true where id=$1',[invited]);
    await rows('update profiles set has_directory_name=true where id=$1',[noName]);
    await as('anon');
    assert.equal(await visible('private-label'),true);
    assert.equal(await visible('Invited Specialist'),false);
    await db.exec('reset role');
    await rows("update auth.users set raw_user_meta_data=raw_user_meta_data || $1::jsonb where id=$2",
      [{ specialty:'Unreviewed update',role:'admin' },applicant]);
    await rows('update auth.users set email_confirmed_at=now() where id=$1',[invited]);
    await as('anon');
    assert.equal(await visible('Invited Specialist'),true);
    assert.equal((await directory()).find(row => row.display_name===signUp.display_name).specialty,signUp.specialty);
    await as('authenticated',admin);
    await denied("update profiles set portfolio_url='http://example.test' where id=$1",[applicant],'23514');
    await rows("update profiles set display_name='private-label@example.test' where id=$1",[noName]);
    await as('anon');
    assert.equal(await visible('private-label@example.test'),false);
    await as('authenticated',admin);
    await rows("update profiles set display_name='@Editorial' where id=$1",[noName]);
    await rows('update profiles set active=false,removed=true where id=$1',[applicant]);
    await as('anon');
    assert.equal(await visible('@Editorial'),true);
    assert.equal(await visible(signUp.display_name),false);
    await as('authenticated',applicant);
    await denied("insert into testimonials(quote,client_name) values ('Blocked','Disabled')");
  });

  await t.test('only admins can restore removed members and approval stays separate', async () => {
    const id = uuid(5);
    await as('authenticated', id);
    assert.equal(await count('update profiles set removed=false where id=$1 returning id',[id]), 0);
    await denied("select save_expert_bio('I edit fiction.', 'Blocked')", [], 'P0001');
    await as('authenticated', admin);
    for (let pass = 0; pass < 2; pass++) {
      assert.equal(await count('update profiles set removed=false where id=$1 and removed returning id',[id]), 1);
      assert.equal(await value('select active from profiles where id=$1',[id]), false);
      if (!pass) assert.equal(await count('update profiles set removed=true where id=$1 and not active returning id',[id]), 1);
    }
    await rows('update profiles set active=true where id=$1',[id]);
    await as('anon');
    assert.equal(await count("select * from list_team_experts() where display_name='Indigo Writer'"), 1);
  });
});
