import { getSupabaseBrowserClient, hasSupabaseBrowserConfig } from "./supabase.js";

const request = async (path, options = {}) => {
  let accessToken = "";
  const method = options.method || "GET";
  const needsAuthentication = path === "/auth/me" || path.startsWith("/admin/") || method !== "GET";
  if (hasSupabaseBrowserConfig && needsAuthentication && path !== "/auth/login") {
    const client = await getSupabaseBrowserClient();
    const { data } = await client.auth.getSession();
    accessToken = data.session?.access_token || "";
  }
  const response = await fetch(`/api${path}`, {
    headers: { "Content-Type": "application/json", ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}), ...options.headers },
    ...options,
  });
  if (response.status === 204) return null;
  const text = await response.text();
  let data = {};
  let isJson = false;
  try {
    data = text ? JSON.parse(text) : {};
    isJson = true;
  } catch {
    // A SPA fallback can return index.html with HTTP 200 when an API route is missing.
  }
  if (!response.ok || !isJson) {
    throw new Error(data.message || "Backend tidak merespons. Pastikan `npm run server` sedang berjalan, lalu muat ulang halaman.");
  }
  return data;
};

export const api = {
  get: (path) => request(path),
  post: async (path, body) => {
    if (path === "/auth/logout") {
      if (hasSupabaseBrowserConfig) {
        const client = await getSupabaseBrowserClient();
        await client.auth.signOut();
      }
      return null;
    }
    const result = await request(path, { method: "POST", body: JSON.stringify(body) });
    if (path === "/auth/login") {
      const { accessToken, refreshToken, email } = result;
      const client = await getSupabaseBrowserClient();
      const { error } = await client.auth.setSession({ access_token: accessToken, refresh_token: refreshToken });
      if (error) throw error;
      return { email };
    }
    return result;
  },
  put: (path, body) => request(path, { method: "PUT", body: JSON.stringify(body) }),
  delete: (path) => request(path, { method: "DELETE" }),
};
