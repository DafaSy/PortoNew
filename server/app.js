/* global process, Buffer */
import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
import express from "express";
import { normalizeExternalUrl, toDisplayImageUrl } from "../src/lib/urlHelpers.js";

dotenv.config();

const app = express();
const storageBucket = process.env.SUPABASE_STORAGE_BUCKET || "portfolio-media";
const configuredAdminEmail = String(process.env.ADMIN_EMAIL || "").trim().toLowerCase();
const supabaseSecretKey = process.env.SUPABASE_SECRET_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabasePublishableKey = process.env.SUPABASE_PUBLISHABLE_KEY || process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
let adminClient;
let authClient;

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const getSupabaseAdmin = () => {
  if (!process.env.SUPABASE_URL || !supabaseSecretKey) {
    throw new HttpError(503, "Supabase belum dikonfigurasi. Tambahkan SUPABASE_URL dan SUPABASE_SECRET_KEY.");
  }
  adminClient ||= createClient(process.env.SUPABASE_URL, supabaseSecretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  return adminClient;
};

const getSupabaseAuth = () => {
  if (!process.env.SUPABASE_URL || !supabasePublishableKey) {
    throw new HttpError(503, "Supabase Auth belum dikonfigurasi. Tambahkan SUPABASE_URL dan SUPABASE_PUBLISHABLE_KEY.");
  }
  authClient ||= createClient(process.env.SUPABASE_URL, supabasePublishableKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  return authClient;
};

const asyncRoute = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
const bearerToken = (req) => String(req.headers.authorization || "").match(/^Bearer\s+(.+)$/i)?.[1] || "";

const getVerifiedAdmin = async (req) => {
  const token = bearerToken(req);
  if (!token || !configuredAdminEmail) return null;
  const { data, error } = await getSupabaseAdmin().auth.getUser(token);
  const user = data?.user;
  if (error || !user?.email || user.email.toLowerCase() !== configuredAdminEmail) return null;
  return { id: user.id, email: user.email };
};

const requireAdmin = asyncRoute(async (req, res, next) => {
  const admin = await getVerifiedAdmin(req);
  if (!admin) return res.status(401).json({ message: "Login admin diperlukan." });
  req.admin = admin;
  return next();
});

const normalize = (row) => {
  if (!row) return row;
  const result = { ...row };
  if (typeof result.tags === "string") {
    try { result.tags = JSON.parse(result.tags); } catch { result.tags = []; }
  }
  if (result.image) result.image = toDisplayImageUrl(result.image);
  if (Object.hasOwn(result, "icon_label")) {
    result.iconLabel = result.icon_label;
    delete result.icon_label;
  }
  delete result.created_at;
  delete result.updated_at;
  return result;
};

const sanitize = (item, type) => {
  const fields = type === "skills" ? ["name", "level", "category", "description", "icon", "url"] : ["name", "description", "image", "tags", "url", "date", "icon", "iconLabel"];
  const result = {};
  for (const field of fields) result[field] = item[field] ?? (field === "tags" ? [] : "");
  result.name = String(result.name).trim();
  if (!result.name || (type !== "skills" && !String(result.description).trim())) throw new HttpError(400, "Nama dan deskripsi wajib diisi.");
  if (type === "skills" && (!String(result.level).trim() || !String(result.category).trim())) throw new HttpError(400, "Level dan kategori wajib diisi.");
  if (result.url) {
    result.url = normalizeExternalUrl(result.url);
    if (!result.url) throw new HttpError(400, "URL tidak valid. Gunakan link HTTP/HTTPS atau link Google Drive.");
  }
  if (type !== "skills") {
    result.tags = Array.isArray(result.tags) ? result.tags.map((tag) => String(tag).trim()).filter(Boolean) : [];
    if (result.image) {
      result.image = toDisplayImageUrl(result.image);
      if (!result.image) throw new HttpError(400, "URL gambar tidak valid.");
    }
  }
  return result;
};

const toDatabaseRow = (item, type) => type === "skills" ? item : {
  name: item.name,
  description: item.description,
  image: item.image,
  tags: item.tags,
  url: item.url,
  date: item.date,
  icon: item.icon,
  icon_label: item.iconLabel,
};

const contentTypes = ["projects", "certifications", "skills"];

app.disable("x-powered-by");
app.use(express.json({ limit: "5mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ service: "portfolio-api", database: "supabase", configured: Boolean(process.env.SUPABASE_URL && supabaseSecretKey && supabasePublishableKey) });
});

app.get("/api/media/drive/:fileId", asyncRoute(async (req, res) => {
  const fileId = String(req.params.fileId || "");
  if (!/^[A-Za-z0-9_-]{10,200}$/.test(fileId)) throw new HttpError(400, "Google Drive file ID tidak valid.");
  const upstream = await fetch(`https://lh3.googleusercontent.com/d/${encodeURIComponent(fileId)}=w1600`, {
    headers: { Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8", "User-Agent": "Dafa-Portfolio/1.0" },
  });
  const contentType = upstream.headers.get("content-type") || "";
  if (!upstream.ok || !contentType.startsWith("image/")) throw new HttpError(502, "Gambar Google Drive tidak dapat dimuat. Pastikan akses file adalah Anyone with the link.");
  const image = Buffer.from(await upstream.arrayBuffer());
  res.set({ "Content-Type": contentType, "Content-Length": String(image.length), "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800", "X-Content-Type-Options": "nosniff" });
  res.send(image);
}));

app.post("/api/auth/login", asyncRoute(async (req, res) => {
  if (!configuredAdminEmail) throw new HttpError(503, "ADMIN_EMAIL belum dikonfigurasi.");
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");
  if (email !== configuredAdminEmail) throw new HttpError(401, "Email atau password salah.");
  const { data, error } = await getSupabaseAuth().auth.signInWithPassword({ email, password });
  if (error || !data.session) throw new HttpError(401, "Email atau password salah.");
  res.json({ email: data.user.email, accessToken: data.session.access_token, refreshToken: data.session.refresh_token });
}));

app.get("/api/auth/me", asyncRoute(async (req, res) => {
  const admin = await getVerifiedAdmin(req);
  res.json({ admin });
}));

app.post("/api/auth/change-password", requireAdmin, asyncRoute(async (req, res) => {
  const currentPassword = String(req.body.currentPassword || "");
  const newPassword = String(req.body.newPassword || "");
  if (newPassword.length < 10) throw new HttpError(400, "Password baru minimal 10 karakter.");
  const { error: signInError } = await getSupabaseAuth().auth.signInWithPassword({ email: req.admin.email, password: currentPassword });
  if (signInError) throw new HttpError(400, "Password saat ini salah.");
  const { error } = await getSupabaseAdmin().auth.admin.updateUserById(req.admin.id, { password: newPassword });
  if (error) throw error;
  res.json({ message: "Password berhasil diperbarui." });
}));

app.post("/api/uploads", requireAdmin, asyncRoute(async (req, res) => {
  const match = String(req.body.data || "").match(/^data:image\/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)$/);
  if (!match) throw new HttpError(400, "Gunakan gambar PNG, JPG, atau WebP.");
  const bytes = Buffer.from(match[2], "base64");
  if (bytes.length > 3 * 1024 * 1024) throw new HttpError(400, "Ukuran gambar maksimal 3 MB.");
  const extension = match[1] === "jpeg" ? "jpg" : match[1];
  const filename = `portfolio/${new Date().getUTCFullYear()}/${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${extension}`;
  const supabase = getSupabaseAdmin();
  const { error } = await supabase.storage.from(storageBucket).upload(filename, bytes, { contentType: `image/${match[1]}`, cacheControl: "31536000", upsert: false });
  if (error) throw error;
  const { data } = supabase.storage.from(storageBucket).getPublicUrl(filename);
  res.status(201).json({ url: data.publicUrl });
}));

app.get("/api/admin/export", requireAdmin, asyncRoute(async (_req, res) => {
  const supabase = getSupabaseAdmin();
  const results = await Promise.all(contentTypes.map((type) => supabase.from(type).select("*").order("id", { ascending: false })));
  const failed = results.find(({ error }) => error);
  if (failed?.error) throw failed.error;
  res.json({ exportedAt: new Date().toISOString(), ...Object.fromEntries(contentTypes.map((type, index) => [type, results[index].data.map(normalize)])) });
}));

for (const type of contentTypes) {
  app.get(`/api/${type}`, asyncRoute(async (_req, res) => {
    const { data, error } = await getSupabaseAdmin().from(type).select("*").order("id", { ascending: false });
    if (error) throw error;
    res.json(data.map(normalize));
  }));

  app.post(`/api/${type}`, requireAdmin, asyncRoute(async (req, res) => {
    const payload = toDatabaseRow(sanitize(req.body, type), type);
    const { data, error } = await getSupabaseAdmin().from(type).insert(payload).select().single();
    if (error) throw error;
    res.status(201).json(normalize(data));
  }));

  app.put(`/api/${type}/:id`, requireAdmin, asyncRoute(async (req, res) => {
    const payload = toDatabaseRow(sanitize(req.body, type), type);
    const { data, error } = await getSupabaseAdmin().from(type).update(payload).eq("id", req.params.id).select().single();
    if (error) throw error;
    res.json(normalize(data));
  }));

  app.delete(`/api/${type}/:id`, requireAdmin, asyncRoute(async (req, res) => {
    const { error } = await getSupabaseAdmin().from(type).delete().eq("id", req.params.id);
    if (error) throw error;
    res.status(204).end();
  }));
}

app.use((error, _req, res, _next) => {
  void _next;
  const status = error.status || 500;
  if (status >= 500) console.error(error);
  res.status(status).json({ message: status >= 500 ? "Terjadi kesalahan pada layanan Supabase." : error.message });
});

export default app;
