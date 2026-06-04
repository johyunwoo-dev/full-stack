/*import express from "express";
import db, { initDb } from "./db.js";
import { createMemo, getMemos, getMemoById } from "./db.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, server!");
});

app.get("/memos", (req, res) => {
  getMemos((err, rows) => {
    if (err) {
      return res
        .status(500)
        .json({ success: false, message: "db error" });
    }
    res.json({ success: true, data: rows });
  });
});

app.get("/memos/:index", (req, res) => {
  const index = Number(req.params.index);
  if (!Number.isInteger(index) || index <= 0) {
    return res.status(400).json({ success: false, message: "invalid index" });
  }

  getMemoById(index, (err, row) => {
    if (err) {
      return res
        .status(500)
        .json({ success: false, message: "db error" });
    }
    if (!row) {
      return res
        .status(404)
        .json({ success: false, message: "not found" });
    }
    res.json({ success: true, data: row });
  });
});

app.post("/memos", (req, res) => {
  const { title, content = "" } = req.body;
  if (!title?.trim()) {
    return res.status(400).json({ success: false, message: "title is required" });
  }

  createMemo(title.trim(), content, (err, id) => {
    if (err) {
      return res
        .status(500)
        .json({ success: false, message: "db error" });
    }
    res.status(201).json({ success: true, data: { id } });
  });
});

initDb((err) => {
  if (err) {
    console.error("Failed to initialize DB", err);
    process.exit(1);
  }
  app.listen(PORT, () => console.log(`Server is running on ${PORT}`));
});*/

import express from "express";
import { initDb } from "./db.js";
import memosRouter from "./routes/memos.js";
import "dsmhs-screener";

const app = express();
const PORT = process.env.PORT || 3030;

app.use(express.json());
app.use("/memos", memosRouter);

app.get("/", (req, res) => {
  res.send("Memo Board API");
});

app.get("/health", (req, res) => {
  res.json({ success: true, data: { ok: true } });
});

initDb((err) => {
  if (err) {
    console.error("Failed to initialize DB", err);
    process.exit(1);
  }

  app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
  });
});

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static(path.join(__dirname, "../public")));