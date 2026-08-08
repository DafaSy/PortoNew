import app from "../server/app.js";

export default function handler(req, res) {
  const rewrittenUrl = new URL(req.url, "http://localhost");
  const apiPath = rewrittenUrl.searchParams.get("path") || "";
  rewrittenUrl.searchParams.delete("path");
  const query = rewrittenUrl.searchParams.toString();

  req.url = `/api/${apiPath}${query ? `?${query}` : ""}`;
  return app(req, res);
}
