const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

app.post("/api/start", async (req, res) => {
  const { task, duration_min } = req.body;
  const result = await pool.query(
    `INSERT INTO sessions (task, duration_min) VALUES ($1, $2) RETURNING id`,
    [task, duration_min]
  );
  res.json({ session_id: result.rows[0].id });
});

app.post("/api/end", async (req, res) => {
  const { session_id, result, reason, notes } = req.body;
  await pool.query(
    `UPDATE sessions SET ended_at = NOW(), result = $1, reason = $2, notes = $3 WHERE id = $4`,
    [result, reason, notes, session_id]
  );
  res.json({ ok: true });
});

app.get("/api/history", async (req, res) => {
  const result = await pool.query(
    `SELECT * FROM sessions ORDER BY started_at DESC LIMIT 50`
  );
  res.json(result.rows);
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Server running on port", port));
