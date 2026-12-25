import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

let tableReady;
function ensureTable() {
  if (!tableReady) {
    tableReady = env.DB.prepare(
      "CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0)"
    ).run();
  }
  return tableReady;
}

app.get("/api/items", async (req, res) => {
  await ensureTable();
  const { results } = await env.DB.prepare("SELECT * FROM items ORDER BY id").all();
  res.json(results);
});

app.post("/api/items", async (req, res) => {
  await ensureTable();
  const title = typeof req.body?.title === "string" ? req.body.title.trim() : "";
  if (title === "") return res.status(400).json({ error: "title is required" });

  const item = await env.DB.prepare("INSERT INTO items (title) VALUES (?) RETURNING *")
    .bind(title)
    .first();
  res.status(201).json(item);
});

app.put("/api/items/:id", async (req, res) => {
  await ensureTable();
  const id = Number(req.params.id);
  const existing = await env.DB.prepare("SELECT * FROM items WHERE id = ?").bind(id).first();
  if (!existing) return res.status(404).json({ error: "not found" });

  const title = req.body?.title !== undefined
    ? (typeof req.body.title === "string" ? req.body.title.trim() : "")
    : existing.title;
  if (title === "") return res.status(400).json({ error: "title is required" });

  const done = req.body?.done !== undefined ? (req.body.done ? 1 : 0) : existing.done;
  const item = await env.DB.prepare("UPDATE items SET title = ?, done = ? WHERE id = ? RETURNING *")
    .bind(title, done, id)
    .first();
  res.json(item);
});

app.delete("/api/items/:id", async (req, res) => {
  await ensureTable();
  const result = await env.DB.prepare("DELETE FROM items WHERE id = ?")
    .bind(Number(req.params.id))
    .run();
  if (result.meta.changes === 0) return res.status(404).json({ error: "not found" });

  res.status(204).end();
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
