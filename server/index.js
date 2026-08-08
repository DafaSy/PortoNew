/* global process */
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import app from "./app.js";

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const port = process.env.PORT || 3001;

app.use(express.static(path.join(rootDir, "dist")));
app.get("/{*path}", (_req, res) => res.sendFile(path.join(rootDir, "dist", "index.html")));

app.listen(port, () => console.log(`Portfolio API running on port ${port}`));
