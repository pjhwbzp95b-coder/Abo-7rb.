import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.static(path.join(__dirname, "public")));
app.get("/api/status", (_req, res) => {
  res.json({ ok: true, name: "Abo 7rb", mode: "demo" });
});
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Abo 7rb panel running on ${port}`));
