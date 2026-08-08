/* global process */
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import { DEFAULT_CERTIFICATIONS, DEFAULT_PROJECTS, DEFAULT_SKILLS } from "../src/data/portfolioData.js";

dotenv.config();

const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
const required = ["SUPABASE_URL", "ADMIN_EMAIL", "ADMIN_PASSWORD"];
const missing = required.filter((key) => !process.env[key]);
if (!supabaseSecretKey) missing.push("SUPABASE_SECRET_KEY");
if (missing.length) throw new Error(`Environment variable belum lengkap: ${missing.join(", ")}`);

const supabase = createClient(process.env.SUPABASE_URL, supabaseSecretKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const projectRows = DEFAULT_PROJECTS.map(({ iconLabel, ...item }) => ({ ...item, icon_label: iconLabel }));
const certificationRows = DEFAULT_CERTIFICATIONS.map(({ iconLabel, ...item }) => ({ ...item, icon_label: iconLabel }));

const upsertContent = async (table, rows) => {
  const { error } = await supabase.from(table).upsert(rows, { onConflict: "name" });
  if (error) throw error;
  console.log(`${table}: ${rows.length} item tersinkronisasi.`);
};

const ensureAdmin = async () => {
  const email = process.env.ADMIN_EMAIL.trim().toLowerCase();
  const { data, error } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (error) throw error;
  const existing = data.users.find((user) => user.email?.toLowerCase() === email);
  if (existing) {
    const { error: updateError } = await supabase.auth.admin.updateUserById(existing.id, { password: process.env.ADMIN_PASSWORD, email_confirm: true });
    if (updateError) throw updateError;
    console.log(`Admin Supabase diperbarui: ${email}`);
    return;
  }
  const { error: createError } = await supabase.auth.admin.createUser({ email, password: process.env.ADMIN_PASSWORD, email_confirm: true });
  if (createError) throw createError;
  console.log(`Admin Supabase dibuat: ${email}`);
};

await ensureAdmin();
await upsertContent("projects", projectRows);
await upsertContent("certifications", certificationRows);
await upsertContent("skills", DEFAULT_SKILLS);
console.log("Seed Supabase selesai.");
