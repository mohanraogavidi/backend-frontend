import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const router = express.Router();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const backendDir = path.resolve(__dirname, "..");
const projectRoot = path.resolve(backendDir, "..");

const shopSrcDir = path.join(projectRoot, "shopping-app", "src");

function listFilesRecursive(dir, extensions) {
  const results = [];
  const items = fs.readdirSync(dir, { withFileTypes: true });

  for (const item of items) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) {
      results.push(...listFilesRecursive(full, extensions));
    } else {
      const ext = path.extname(item.name).toLowerCase();
      if (extensions.includes(ext)) {
        results.push(full);
      }
    }
  }
  return results;
}

router.get("/jsx", (req, res) => {
  try {
    if (!fs.existsSync(shopSrcDir)) {
      return res.status(404).json({ error: "shopping-app/src not found" });
    }

    const files = listFilesRecursive(shopSrcDir, [".jsx", ".tsx"]).map((abs) =>
      path.relative(shopSrcDir, abs).replace(/\\/g, "/")
    );

    return res.json({ base: "shopping-app/src", count: files.length, files });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

router.get("/content", (req, res) => {
  try {
    const rel = req.query.file;

    if (!rel) return res.status(400).json({ error: "file query required" });

    const requestedPath = path.normalize(rel).replace(/^\/+/, "");
    const absPath = path.resolve(shopSrcDir, requestedPath);

    if (!absPath.startsWith(shopSrcDir))
      return res.status(400).json({ error: "Invalid path" });

    if (!fs.existsSync(absPath))
      return res.status(404).json({ error: "File not found" });

    const content = fs.readFileSync(absPath, "utf8");

    return res.type("text/plain").send(content);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

export default router;
