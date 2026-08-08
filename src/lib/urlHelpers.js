export const normalizeExternalUrl = (value) => {
  const raw = String(value || "").trim();
  if (!raw) return "";
  const candidate = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const parsed = new URL(candidate);
    return ["http:", "https:"].includes(parsed.protocol) ? parsed.toString() : "";
  } catch {
    return "";
  }
};

export const getGoogleDriveFileId = (value) => {
  const url = normalizeExternalUrl(value);
  if (!url) return "";
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "lh3.googleusercontent.com") {
      return parsed.pathname.match(/^\/d\/([^=/?]+)/)?.[1] || "";
    }
    if (!parsed.hostname.endsWith("drive.google.com")) return "";
    const pathMatch = parsed.pathname.match(/\/file\/d\/([^/]+)/);
    return pathMatch?.[1] || parsed.searchParams.get("id") || "";
  } catch {
    return "";
  }
};

export const toDisplayImageUrl = (value) => {
  const raw = String(value || "").trim();
  if (!raw || raw.startsWith("/")) return raw;
  const driveId = getGoogleDriveFileId(raw);
  if (driveId) return `/api/media/drive/${encodeURIComponent(driveId)}`;
  return normalizeExternalUrl(raw);
};

export const isUsableExternalUrl = (value) => Boolean(normalizeExternalUrl(value));
