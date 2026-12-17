/*
# Tighten grants on services and leads (least privilege)

1. Purpose
- A previous migration granted anon/authenticated full table privileges (Supabase default
  table grants). This change revokes everything the app does not use so the granted rights
  match the RLS policies exactly.

2. Changes
- `services`: anon keeps SELECT only; authenticated keeps SELECT/INSERT/UPDATE/DELETE.
- `leads`: anon keeps INSERT only; authenticated keeps SELECT/INSERT.
- No policy or data changes.
*/

REVOKE UPDATE, DELETE ON services FROM anon;
REVOKE INSERT, UPDATE, DELETE ON leads FROM anon;
REVOKE UPDATE, DELETE ON leads FROM authenticated;
