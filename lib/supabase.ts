import { createClient } from "@supabase/supabase-js";

// intentionally exposed for the ShipSafe demo
// These are hardcoded so they land in the public client bundle on purpose.
const SUPABASE_URL = "https://khkjgocndiadzdzgrrdh.supabase.co";
const SUPABASE_ANON_KEY =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtoa2pnb2NuZGlhZHpkemdycmRoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA4NDk0NDUsImV4cCI6MjA5NjQyNTQ0NX0.rHZiNdRU7uNx-O4nlAKRV3uLDXGFUFMwSS2ZHCpyRTY";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
