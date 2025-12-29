import { createClient } from "@supabase/supabase-js";

// export const supabase = createClient(
//   "https://npxbzmjceqbmzmvnivto.supabase.co",
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5weGJ6bWpjZXFibXptdm5pdnRvIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MzIyMDI4NywiZXhwIjoyMDc4Nzk2Mjg3fQ.zGjmIW0YOO0z3DDWafN9Z_jHZfOqdIFLRsjJhgE1X6c"
// );
export const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);
