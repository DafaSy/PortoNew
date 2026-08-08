/* eslint-disable react-hooks/set-state-in-effect, react-hooks/exhaustive-deps */
import { createElement, useEffect, useMemo, useState } from "react";
import {
  Award,
  Check,
  Cloud,
  Copy,
  Download,
  ExternalLink,
  FolderKanban,
  Image,
  LayoutDashboard,
  Link2,
  LogOut,
  Pencil,
  Plus,
  Search,
  Settings,
  Shield,
  Sparkles,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { ThemeToggle } from "../component/ThemeToggle.jsx";
import { api } from "../lib/api.js";
import { CONTENT_ICON_OPTIONS, getContentIcon, getContentIconLabel } from "../lib/contentIcons.jsx";
import { normalizeExternalUrl, toDisplayImageUrl } from "../lib/urlHelpers.js";

const contentTypes = {
  projects: { singular: "Project", label: "Projects", Icon: FolderKanban },
  certifications: { singular: "Certification", label: "Certifications", Icon: Award },
  skills: { singular: "Skill", label: "Skills", Icon: Sparkles },
};

const emptyForm = () => ({
  name: "",
  description: "",
  image: "",
  tags: "",
  url: "",
  date: "",
  icon: "sparkles",
  iconLabel: "Creative",
  level: "",
  category: "",
});

const inputClass = "w-full rounded-xl border border-border bg-background/75 px-4 py-3 text-sm outline-none transition focus:border-primary/60 focus:ring-2 focus:ring-primary/20";
const IconGlyph = ({ value, size = 20 }) => createElement(getContentIcon(value, "sparkles"), { size, "aria-hidden": true });
const TypeGlyph = ({ type, size = 20 }) => createElement(contentTypes[type].Icon, { size, "aria-hidden": true });

function IconPickerField({ value, onChange }) {
  const selected = CONTENT_ICON_OPTIONS.find((option) => option.value === value) || CONTENT_ICON_OPTIONS[0];
  return (
    <fieldset className="rounded-2xl border border-border bg-background/45 p-4 md:col-span-2 sm:p-5">
      <legend className="px-2 text-left text-sm font-semibold">Card icon</legend>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-left">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-[0_10px_26px_hsl(var(--primary)/0.25)]"><IconGlyph value={selected.value} size={21} /></span>
          <div><p className="font-semibold">{selected.label}</p><p className="text-xs text-muted-foreground">Icon ini akan tampil pada card portofolio.</p></div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400"><Check size={13} /> Selected</span>
      </div>
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
        {CONTENT_ICON_OPTIONS.map(({ value: optionValue, label, Icon }) => (
          <button key={optionValue} type="button" title={label} aria-label={`Use ${label} icon`} aria-pressed={value === optionValue} onClick={() => onChange(optionValue, label)} className={`group flex min-h-16 flex-col items-center justify-center gap-1.5 rounded-xl border px-1.5 py-2 transition-all ${value === optionValue ? "border-primary bg-primary/10 text-primary ring-2 ring-primary/10" : "border-border bg-card/60 text-muted-foreground hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"}`}>
            <Icon size={18} className="transition-transform group-hover:scale-110" />
            <span className="max-w-full truncate text-[9px] font-semibold">{label}</span>
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function UrlField({ value, onChange, skill }) {
  return (
    <label className="text-left text-sm font-medium">
      {skill ? "Evidence / resource URL" : "External URL"}
      <div className="relative mt-2"><Link2 className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} /><input value={value} onChange={(event) => onChange(event.target.value)} placeholder="https://drive.google.com/..." inputMode="url" className={`${inputClass} pl-11`} /></div>
      <span className="mt-2 flex items-center gap-1.5 text-xs font-normal text-muted-foreground"><Cloud size={13} /> Mendukung website, GitHub, dan Google Drive. Atur GDrive ke “Anyone with the link”.</span>
    </label>
  );
}

export default function Admin() {
  const [admin, setAdmin] = useState(null);
  const [type, setType] = useState("projects");
  const [panel, setPanel] = useState("content");
  const [items, setItems] = useState([]);
  const [counts, setCounts] = useState({ projects: 0, certifications: 0, skills: 0 });
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = async (selected = type) => {
    const data = await api.get(`/${selected}`);
    setItems(data);
    setCounts((current) => ({ ...current, [selected]: data.length }));
  };

  const loadCounts = async () => {
    const keys = Object.keys(contentTypes);
    const results = await Promise.all(keys.map((key) => api.get(`/${key}`)));
    setCounts(Object.fromEntries(keys.map((key, index) => [key, results[index].length])));
  };

  useEffect(() => {
    api.get("/auth/me").then(({ admin: user }) => setAdmin(user)).catch(() => setAdmin(null)).finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (admin) {
      load().catch((nextError) => setError(nextError.message));
      loadCounts().catch((nextError) => setError(nextError.message));
    }
  }, [admin, type]);

  const visibleItems = useMemo(() => items.filter((item) => `${item.name} ${item.description || ""} ${item.category || ""}`.toLowerCase().includes(search.toLowerCase())), [items, search]);
  const isSkill = type === "skills";
  const previewImage = toDisplayImageUrl(form.image);

  const resetForm = () => {
    setForm(emptyForm());
    setEditingId(null);
    setError("");
  };

  const chooseType = (next) => {
    setType(next);
    setPanel("content");
    setSearch("");
    resetForm();
  };

  const payloadFrom = (value, selectedType = type) => {
    const normalizedUrl = normalizeExternalUrl(value.url);
    if (value.url && !normalizedUrl) throw new Error("URL tidak valid. Gunakan link website atau Google Drive yang lengkap.");
    if (selectedType === "skills") return { name: value.name, level: value.level, category: value.category, description: value.description, icon: value.icon, url: normalizedUrl };
    const image = toDisplayImageUrl(value.image);
    if (value.image && !image) throw new Error("URL cover tidak valid.");
    return {
      name: value.name,
      description: value.description,
      image,
      tags: Array.isArray(value.tags) ? value.tags : value.tags.split(",").map((tag) => tag.trim()).filter(Boolean),
      url: normalizedUrl,
      date: value.date,
      icon: value.icon,
      iconLabel: value.iconLabel || getContentIconLabel(value.icon),
    };
  };

  const refreshAfterMutation = async () => {
    await load();
    await loadCounts();
  };

  const submit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload = payloadFrom(form);
      if (editingId) await api.put(`/${type}/${editingId}`, payload);
      else await api.post(`/${type}`, payload);
      setNotice(editingId ? "Perubahan berhasil disimpan dan card portofolio sudah diperbarui." : `${contentTypes[type].singular} berhasil ditambahkan ke portofolio.`);
      resetForm();
      await refreshAfterMutation();
    } catch (nextError) {
      setError(nextError.message);
    } finally {
      setSaving(false);
    }
  };

  const edit = (item) => {
    setEditingId(item.id);
    setForm({ ...emptyForm(), ...item, iconLabel: item.iconLabel || getContentIconLabel(item.icon), tags: (item.tags || []).join(", ") });
    setNotice(`Editing “${item.name}”. Ubah field lalu klik Save changes.`);
    document.getElementById("content-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const remove = async (item) => {
    if (!window.confirm(`Hapus “${item.name}”? Tindakan ini tidak dapat dibatalkan.`)) return;
    try {
      await api.delete(`/${type}/${item.id}`);
      setNotice("Item berhasil dihapus dari database dan portofolio.");
      if (editingId === item.id) resetForm();
      await refreshAfterMutation();
    } catch (nextError) {
      setError(nextError.message);
    }
  };

  const duplicate = async (item) => {
    try {
      await api.post(`/${type}`, { ...payloadFrom(item), name: `${item.name} (Copy)` });
      setNotice("Salinan item berhasil dibuat.");
      await refreshAfterMutation();
    } catch (nextError) {
      setError(nextError.message);
    }
  };

  const uploadImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
      if (file.size > 3 * 1024 * 1024) {
        setError("Ukuran gambar maksimal 3 MB.");
      return;
    }
    setUploading(true);
    setError("");
    try {
      const data = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
      const result = await api.post("/uploads", { data });
      setForm((current) => ({ ...current, image: result.url }));
      setNotice("Gambar berhasil diunggah dan siap digunakan sebagai cover.");
    } catch (nextError) {
      setError(nextError.message);
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const exportData = async () => {
    const data = await api.get("/admin/export");
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    setNotice("Backup JSON berhasil diunduh.");
  };

  const changePassword = async (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (data.newPassword !== data.confirmPassword) {
      setError("Konfirmasi password belum sama.");
      return;
    }
    try {
      const result = await api.post("/auth/change-password", data);
      setNotice(result.message);
      setError("");
      event.currentTarget.reset();
    } catch (nextError) {
      setError(nextError.message);
    }
  };

  const login = async (event) => {
    event.preventDefault();
    setError("");
    try {
      const user = await api.post("/auth/login", Object.fromEntries(new FormData(event.currentTarget)));
      setAdmin(user);
    } catch (nextError) {
      setError(nextError.message);
    }
  };

  if (loading) return <main className="portfolio-shell grid min-h-screen place-items-center"><ThemeToggle /><div className="h-10 w-10 animate-spin rounded-full border-2 border-primary border-t-transparent" /></main>;

  if (!admin) return (
    <main className="portfolio-shell relative grid min-h-screen place-items-center overflow-hidden px-4">
      <ThemeToggle />
      <div className="absolute h-96 w-96 rounded-full bg-primary/20 blur-[120px]" />
      <form onSubmit={login} className="surface-card relative w-full max-w-md rounded-3xl p-8 text-left">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary text-primary-foreground"><Shield size={22} /></span>
        <p className="mt-7 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Secure workspace</p>
        <h1 className="mt-2 text-4xl font-bold">Admin login</h1>
        <p className="mt-3 leading-7 text-muted-foreground">Kelola seluruh konten portofolio dari satu dashboard.</p>
        {error && <p className="mt-5 rounded-xl border border-red-500/25 bg-red-500/10 p-3 text-sm text-red-500">{error}</p>}
        <div className="mt-7 space-y-4"><input required name="email" type="email" placeholder="Email admin" className={inputClass} /><input required name="password" type="password" placeholder="Password" className={inputClass} /><button className="cosmic-button w-full">Login to dashboard</button></div>
        <a href="/" className="mt-5 block text-center text-sm text-primary">← Kembali ke portofolio</a>
      </form>
    </main>
  );

  return (
    <main className="portfolio-shell min-h-screen text-foreground">
      <ThemeToggle />
      <div className="grid min-h-screen lg:grid-cols-[17rem_1fr]">
        <aside className="border-b border-border bg-card/75 p-5 backdrop-blur-xl lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
          <a href="/" className="flex items-center gap-3 text-left"><span className="grid h-10 w-10 place-items-center rounded-xl bg-primary font-bold text-primary-foreground">D</span><span><span className="block font-semibold">Dafa Portfolio</span><span className="text-xs text-muted-foreground">Content Studio</span></span></a>
          <nav className="mt-8 grid gap-1">
            <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">Workspace</p>
            <button onClick={() => { setPanel("dashboard"); resetForm(); }} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm ${panel === "dashboard" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary/40 hover:text-foreground"}`}><LayoutDashboard size={18} /> Overview</button>
            {Object.entries(contentTypes).map(([key, meta]) => <button key={key} onClick={() => chooseType(key)} className={`flex items-center justify-between rounded-xl px-3 py-3 text-sm ${panel === "content" && type === key ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary/40 hover:text-foreground"}`}><span className="flex items-center gap-3">{createElement(meta.Icon, { size: 18 })}{meta.label}</span><span className="rounded-full bg-secondary/60 px-2 py-0.5 text-xs">{counts[key]}</span></button>)}
            <button onClick={() => { setPanel("settings"); resetForm(); }} className={`mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-sm ${panel === "settings" ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary/40 hover:text-foreground"}`}><Settings size={18} /> Settings</button>
          </nav>
          <div className="mt-8 border-t border-border pt-5 lg:absolute lg:bottom-5 lg:left-5 lg:right-5"><p className="truncate px-3 text-xs text-muted-foreground">{admin.email}</p><button onClick={async () => { await api.post("/auth/logout", {}); setAdmin(null); }} className="mt-2 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-500 hover:bg-red-500/10"><LogOut size={17} /> Logout</button></div>
        </aside>

        <div className="min-w-0 p-4 sm:p-7 lg:p-10">
          <header className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm text-primary">Portfolio Content Studio</p><h1 className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">{panel === "dashboard" ? "Dashboard overview" : panel === "settings" ? "Workspace settings" : `Manage ${contentTypes[type].label}`}</h1></div><a href="/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-2 text-sm hover:border-primary hover:text-primary">View portfolio <ExternalLink size={16} /></a></header>

          {(error || notice) && <div className={`mt-6 flex items-start justify-between rounded-2xl border p-4 text-sm ${error ? "border-red-500/25 bg-red-500/10 text-red-500" : "border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"}`}><p>{error || notice}</p><button onClick={() => { setError(""); setNotice(""); }} aria-label="Dismiss message"><X size={17} /></button></div>}

          {panel === "dashboard" && <section className="mt-8"><div className="grid gap-4 sm:grid-cols-3">{Object.entries(contentTypes).map(([key, meta]) => <button key={key} onClick={() => chooseType(key)} className="surface-card group rounded-3xl p-6 text-left transition hover:-translate-y-1 hover:border-primary/50"><span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">{createElement(meta.Icon, { size: 21 })}</span><p className="mt-6 text-4xl font-bold">{counts[key]}</p><div className="mt-1 flex items-center justify-between text-sm text-muted-foreground"><span>{meta.label} managed</span><span className="text-primary opacity-0 transition group-hover:opacity-100">Open →</span></div></button>)}</div><div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]"><div className="surface-card rounded-3xl p-7 text-left"><p className="text-sm font-semibold text-primary">Database connected</p><h2 className="mt-2 text-2xl font-semibold">One source of truth.</h2><p className="mt-3 max-w-xl leading-7 text-muted-foreground">Project, certification, dan skill pada Content Library adalah card yang tampil di portofolio. Edit di sini akan memperbarui card yang sama.</p><div className="mt-6 flex flex-wrap gap-2">{Object.keys(contentTypes).map((key) => <button key={key} onClick={() => chooseType(key)} className="rounded-full border border-border px-4 py-2 text-sm hover:border-primary hover:text-primary"><Plus size={14} className="mr-1 inline" /> {contentTypes[key].singular}</button>)}</div></div><div className="surface-card rounded-3xl p-7 text-left"><Download className="text-primary" /><h2 className="mt-5 text-xl font-semibold">Backup your content</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Download seluruh data database sebagai JSON.</p><button onClick={exportData} className="mt-5 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground">Export JSON</button></div></div></section>}

          {panel === "content" && <>
            <section id="content-form" className="surface-card mt-8 scroll-mt-8 rounded-3xl p-5 sm:p-7">
              <div className="mb-6 flex items-center justify-between"><div className="text-left"><p className="text-sm text-primary">{editingId ? `Editing database item #${editingId}` : "Create database content"}</p><h2 className="mt-1 text-2xl font-semibold">{editingId ? `Edit ${contentTypes[type].singular}` : `Add new ${contentTypes[type].singular}`}</h2></div><span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><TypeGlyph type={type} size={21} /></span></div>
              <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
                <label className="text-left text-sm font-medium">Name<input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder={`${contentTypes[type].singular} name`} className={`${inputClass} mt-2`} /></label>
                {isSkill ? <>
                  <label className="text-left text-sm font-medium">Level<select required value={form.level} onChange={(event) => setForm({ ...form, level: event.target.value })} className={`${inputClass} mt-2`}><option value="">Select level</option><option>Beginner</option><option>Intermediate</option><option>Intermediate to Advanced</option><option>Advanced</option></select></label>
                  <label className="text-left text-sm font-medium">Category<input required value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} placeholder="Web Development" className={`${inputClass} mt-2`} /></label>
                  <UrlField skill value={form.url} onChange={(url) => setForm({ ...form, url })} />
                  <label className="text-left text-sm font-medium md:col-span-2">Description<textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Explain how you use this skill..." className={`${inputClass} mt-2 min-h-28 resize-none`} /></label>
                </> : <>
                  <label className="text-left text-sm font-medium">Year / date<input value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} placeholder="2026" className={`${inputClass} mt-2`} /></label>
                  <label className="text-left text-sm font-medium md:col-span-2">Description<textarea required value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="Describe the work, your role, and its result..." className={`${inputClass} mt-2 min-h-32 resize-none`} /></label>
                  <div className="md:col-span-2"><p className="text-left text-sm font-medium">Cover image</p><div className="mt-2 grid gap-4 rounded-2xl border border-dashed border-border bg-background/35 p-4 sm:grid-cols-[9rem_1fr]">{previewImage ? <img src={previewImage} alt="Cover preview" className="h-28 w-full rounded-xl object-cover" /> : <div className="grid h-28 place-items-center rounded-xl bg-secondary/45 text-muted-foreground"><Image size={24} /></div>}<div className="flex flex-col justify-center gap-3"><input value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} placeholder="Image URL, Google Drive link, or upload" className={inputClass} /><div className="flex flex-wrap items-center gap-3"><label className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-primary/40 px-4 py-2 text-sm text-primary transition hover:bg-primary hover:text-primary-foreground"><Upload size={15} />{uploading ? "Uploading..." : "Upload image"}<input type="file" accept="image/png,image/jpeg,image/webp" onChange={uploadImage} className="hidden" disabled={uploading} /></label><span className="text-xs text-muted-foreground">PNG, JPG, WebP, atau shared GDrive image.</span></div></div></div></div>
                  <UrlField value={form.url} onChange={(url) => setForm({ ...form, url })} />
                  <label className="text-left text-sm font-medium">Tags<input value={form.tags} onChange={(event) => setForm({ ...form, tags: event.target.value })} placeholder="React, Tailwind, Vite" className={`${inputClass} mt-2`} /><span className="mt-2 block text-xs font-normal text-muted-foreground">Pisahkan setiap tag dengan koma.</span></label>
                </>}

                <IconPickerField value={form.icon} onChange={(icon, iconLabel) => setForm({ ...form, icon, iconLabel })} />

                <div className="flex flex-wrap gap-3 md:col-span-2"><button disabled={saving} className="cosmic-button inline-flex items-center gap-2"><Plus size={17} />{saving ? "Saving..." : editingId ? "Save changes" : `Add ${contentTypes[type].singular}`}</button>{editingId && <button type="button" onClick={resetForm} className="rounded-full border border-border px-5 py-3 text-sm hover:border-primary hover:text-primary">Cancel edit</button>}</div>
              </form>
            </section>

            <section className="mt-8">
              <div className="flex flex-wrap items-end justify-between gap-4"><div className="text-left"><p className="text-sm text-primary">Content library</p><h2 className="mt-1 text-2xl font-semibold">{items.length} {contentTypes[type].label}</h2><p className="mt-1 text-sm text-muted-foreground">Setiap item di bawah adalah card yang dapat diedit.</p></div><label className="relative w-full sm:w-72"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={17} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search content..." className={`${inputClass} pl-11`} /></label></div>
              <div className="mt-5 grid gap-3">{visibleItems.map((item) => <article key={item.id} className={`surface-card flex flex-col gap-4 rounded-2xl p-4 text-left sm:flex-row sm:items-center ${editingId === item.id ? "border-primary ring-2 ring-primary/10" : ""}`}><div className="relative shrink-0">{!isSkill && item.image ? <img src={toDisplayImageUrl(item.image)} alt="" className="h-20 w-full rounded-xl object-cover sm:w-28" /> : <div className="grid h-20 w-full place-items-center rounded-xl bg-secondary/40 text-muted-foreground sm:w-28"><IconGlyph value={item.icon} size={22} /></div>}{!isSkill && <span className="absolute -bottom-2 -right-2 grid h-8 w-8 place-items-center rounded-xl border-2 border-card bg-primary text-primary-foreground shadow-md"><IconGlyph value={item.icon} size={14} /></span>}</div>{isSkill && <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><IconGlyph value={item.icon} size={20} /></span>}<div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="truncate font-semibold">{item.name}</h3><span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">{getContentIconLabel(item.icon)}</span></div><p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{isSkill ? `${item.level} · ${item.category}` : item.description}</p>{item.url && <a href={item.url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs text-primary hover:underline"><Link2 size={11} /> Attached URL</a>}</div><div className="flex shrink-0 flex-wrap gap-2"><button onClick={() => duplicate(item)} title="Duplicate" className="inline-flex h-10 items-center gap-2 rounded-xl border border-border px-3 text-sm hover:border-primary hover:text-primary"><Copy size={16} /><span className="hidden xl:inline">Copy</span></button><button onClick={() => edit(item)} title="Edit" className="inline-flex h-10 items-center gap-2 rounded-xl border border-primary/30 bg-primary/5 px-3 text-sm text-primary hover:bg-primary hover:text-primary-foreground"><Pencil size={16} /><span className="hidden xl:inline">Edit</span></button><button onClick={() => remove(item)} title="Delete" className="grid h-10 w-10 place-items-center rounded-xl border border-red-500/30 text-red-500 hover:bg-red-500/10"><Trash2 size={16} /></button></div></article>)}{visibleItems.length === 0 && <div className="surface-card rounded-2xl p-12 text-center"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary"><TypeGlyph type={type} size={21} /></span><p className="mt-4 font-semibold">No matching content found.</p><p className="mt-1 text-sm text-muted-foreground">Tambahkan item pertama melalui form di atas.</p></div>}</div>
            </section>
          </>}

          {panel === "settings" && <section className="mt-8 grid gap-6 lg:grid-cols-2"><form onSubmit={changePassword} className="surface-card rounded-3xl p-7 text-left"><span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><Shield size={20} /></span><h2 className="mt-5 text-2xl font-semibold">Change password</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Gunakan minimal 10 karakter dan password yang unik.</p><div className="mt-6 space-y-4"><input required name="currentPassword" type="password" placeholder="Current password" className={inputClass} /><input required name="newPassword" type="password" minLength="10" placeholder="New password" className={inputClass} /><input required name="confirmPassword" type="password" minLength="10" placeholder="Confirm new password" className={inputClass} /><button className="cosmic-button">Update password</button></div></form><div className="surface-card rounded-3xl p-7 text-left"><span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><Download size={20} /></span><h2 className="mt-5 text-2xl font-semibold">Export database</h2><p className="mt-2 text-sm leading-6 text-muted-foreground">Simpan backup project, certification, dan skill dalam format JSON.</p><button onClick={exportData} className="cosmic-button mt-6 inline-flex items-center gap-2"><Download size={17} /> Download backup</button></div></section>}
        </div>
      </div>
    </main>
  );
}
