import { createClient } from "@supabase/supabase-js";
const { SUPABASE_URL, SUPABASE_SECRET_KEY, INITIAL_PASSWORD } = process.env;
if (!INITIAL_PASSWORD || !SUPABASE_URL || !SUPABASE_SECRET_KEY)
  throw Error("Missing setup variables");
const db = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY, {
  auth: { persistSession: false },
});
for (const name of ["tiendd", "duclv"]) {
  const { error } = await db.auth.admin.createUser({
    email: name + "@studyhub.example.com",
    password: INITIAL_PASSWORD,
    email_confirm: true,
    app_metadata: { study_user: name },
  });
  if (error && error.code !== "email_exists") throw error;
  console.log(name, error ? "already exists, unchanged" : "created");
}
