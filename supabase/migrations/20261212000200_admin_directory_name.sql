-- The manage_experts update policy restricts this grant to active admins
-- editing expert rows. Email verification remains controlled by Auth.
grant update (has_directory_name) on public.profiles to authenticated;
