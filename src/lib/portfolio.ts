import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export const portfolioThumbnailBucket = "portfolio-thumbnails";
export const portfolioVideoBucket = "portfolio-videos";
export const mediaBucket = "portfolio-media";
export const thumbnailBucket = "testimonial-thumbnails";
export const bookBucket = "testimonial-covers";
export const videoBucket = "testimonial-videos";
export { portfolioUrl } from "./publicPaths";
export type Publication = "draft" | "published";
export interface WorkPost {
  id: string;
  title: string;
  category: string;
  audience: string;
  summary: string;
  video_path?: string | null;
  drive_url?: string | null;
  thumbnail_path?: string | null;
  image_path: string | null;
  legacy_slug: string | null;
  cover_asset: string | null;
  goal: string;
  scope: string[];
  handover: string;
  service_path: string;
  status: Publication;
  updated_at: string;
}
export interface ClientQuote {
  id: string;
  client_name: string;
  client_title: string;
  quote: string;
  video_path?: string | null;
  videoUrl?: string;
  cover_path?: string | null;
  coverUrl?: string;
  thumbnail_path?: string | null;
  thumbnailUrl?: string;
  drive_url?: string | null;
  status: Publication;
  updated_at: string;
}
export type DisplayWork = WorkPost & { image: string; thumbnailUrl?: string };
export const workColumns = "id,title,summary,category,audience,video_path,drive_url,thumbnail_path,image_path,legacy_slug,cover_asset,goal,scope,handover,service_path,status,updated_at";
export const quoteColumns = "*";

export function contentClient() {
  if (!supabase) throw new Error("The content service has not been configured.");
  return supabase;
}

async function withCovers(rows: WorkPost[]): Promise<DisplayWork[]> {
  async function sign(bucket: string, paths: string[]) {
    const urls = new Map<string, string>();
    if (!paths.length) return urls;
    const { data } = await contentClient().storage.from(bucket).createSignedUrls([...new Set(paths)], 3600);
    for (const item of data || []) {
      if (item.path && item.signedUrl && !item.error) urls.set(item.path, item.signedUrl);
    }
    return urls;
  }
  const [covers, thumbnails] = await Promise.all([
    sign(mediaBucket, rows.flatMap(row => row.image_path || [])),
    sign(portfolioThumbnailBucket, rows.flatMap(row => row.thumbnail_path || [])),
  ]);
  return rows.map(row => ({
    ...row,
    image: covers.get(row.image_path || "") || row.cover_asset || "",
    thumbnailUrl: thumbnails.get(row.thumbnail_path || ""),
  }));
}

export function usePublishedWork({ id, legacySlug, category, categories, audience, homepage = false, limit = 12, page = 0 }: {
  id?: string; legacySlug?: string; category?: string; categories?: string[]; audience?: string; homepage?: boolean; limit?: number; page?: number;
} = {}) {
  const [reload, setReload] = useState(0);
  const queryKey = JSON.stringify([id, legacySlug, category, categories, audience, homepage, limit, page, reload]);
  const [result, setResult] = useState<{key: string; rows: DisplayWork[]; more: boolean; error: boolean} | null>(null);
  useEffect(() => {
    if (!supabase) return;
    let current = true;
    async function load(columns = workColumns) {
      let query = contentClient().from("portfolio_work").select(columns).eq("status", "published");
      if (id) query = query.eq("id", id);
      if (legacySlug) query = query.eq("legacy_slug", legacySlug);
      if (category) query = query.eq("category", category);
      if (categories?.length) query = query.in("category", categories);
      if (audience) query = query.eq("audience", audience);
      if (homepage) query = query.order("homepage_position", { ascending: true, nullsFirst: true });
      const offset = page * limit;
      const { data, error } = await query.order("created_at", { ascending: false }).order("id").range(offset, offset + limit);
      if (error?.code === "42703" && columns === workColumns && /video_path|drive_url|thumbnail_path/.test(error.message)) {
        await load(workColumns.replace("drive_url,thumbnail_path,", "").replace(error.message.includes("video_path") ? "video_path," : "", ""));
        return;
      }
      if (error) throw error;
      const rows = await withCovers((data || []).slice(0, limit) as unknown as WorkPost[]);
      if (current) setResult({ key: queryKey, rows, more: (data?.length || 0) > limit, error: false });
    }
    void load().catch(() => {
      if (current) setResult({ key: queryKey, rows: [], more: false, error: true });
    });
    return () => { current = false; };
  }, [queryKey]);

  const latest = result?.key === queryKey ? result : null;
  return {
    rows: latest?.rows || [],
    loading: !!supabase && !latest,
    more: !!latest?.more,
    error: !supabase || !!latest?.error,
    retry: () => setReload(n => n + 1),
  };
}

export function usePublishedQuotes() {
  const [page, setPage] = useState(0);
  const [retry, setRetry] = useState(0);
  const [result, setResult] = useState({ rows: [] as ClientQuote[], page: -1, more: false, error: false });
  useEffect(() => {
    if (!supabase) return;
    let current = true;
    const size = 6;
    const load = async () => {
      const {data, error} = await contentClient().from("testimonials").select(quoteColumns).eq("status", "published")
        .order("created_at", {ascending:false}).order("id").range(page * size, (page + 1) * size);
      if (error) throw error;
      if (!current) return;
      const next = (data || []).slice(0, size) as ClientQuote[];
      await Promise.all(([
        [bookBucket, "cover_path", "coverUrl"],
        [thumbnailBucket, "thumbnail_path", "thumbnailUrl"],
        [videoBucket, "video_path", "videoUrl"],
      ] as const).map(async ([bucket, pathKey, urlKey]) => {
        const paths = next.flatMap(row => row[pathKey] || []);
        if (!paths.length) return;
        const { data } = await contentClient().storage.from(bucket).createSignedUrls(paths, 3600);
        const urls = new Map(data?.map(item => [item.path, item.signedUrl]));
        for (const row of next) row[urlKey] = urls.get(row[pathKey] || "") || undefined;
      }));
      if (!current) return;
      setResult(old => {
        const known = new Map((page === 0 ? [] : old.rows).map(quote => [quote.id, quote]));
        next.forEach(quote => known.set(quote.id, quote));
        return { rows: [...known.values()], page, more: (data?.length || 0) > size, error: false };
      });
    };
    void load().catch(() => { if (current) setResult(old => ({ ...old, error: true })); });
    return () => { current = false; };
  }, [page, retry]);
  return {
    rows: result.rows,
    more: result.more,
    loading: page !== result.page && !result.error,
    error: result.error,
    next: () => {
      if (result.error) {
        setResult(old => ({ ...old, error: false }));
        setRetry(n => n + 1);
      } else {
        setPage(p => p + 1);
      }
    },
  };
}
