import express from "express";
import { Pool } from "pg";

const PORT = Number(process.env.PORT || 4000);
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

const app = express();
app.disable("x-powered-by");
app.set("trust proxy", true);
app.use(express.json({ limit: "64kb" }));

const SCHEMA = `
  CREATE TABLE IF NOT EXISTS contact_submissions (
    id BIGSERIAL PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    company TEXT,
    project_type TEXT,
    budget TEXT,
    location TEXT,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );
  CREATE INDEX IF NOT EXISTS contact_submissions_created_at_idx
    ON contact_submissions (created_at DESC);
`;

const LIMITS = {
  name: 120,
  email: 180,
  phone: 40,
  company: 140,
  projectType: 80,
  budget: 80,
  location: 140,
  message: 4000,
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const text = (value, max) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

// Light in-memory throttle: five enquiries per ten minutes per address.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const recent = new Map();

const isRateLimited = (key) => {
  const now = Date.now();
  const hits = (recent.get(key) || []).filter((time) => now - time < WINDOW_MS);
  if (hits.length >= MAX_PER_WINDOW) {
    recent.set(key, hits);
    return true;
  }
  hits.push(now);
  recent.set(key, hits);
  return false;
};

const initSchema = async (attempts = 12) => {
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      await pool.query(SCHEMA);
      console.log("inquiry schema ready");
      return;
    } catch (error) {
      if (attempt === attempts) throw error;
      console.warn(`schema init attempt ${attempt} failed: ${error.message}`);
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }
};

app.get("/api/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok" });
  } catch {
    res.status(503).json({ status: "unavailable" });
  }
});

app.post("/api/contact", async (req, res) => {
  const key = req.ip || "unknown";
  if (isRateLimited(key)) {
    res.status(429).json({
      error: "Too many enquiries from this address. Please email us directly.",
    });
    return;
  }

  const body = req.body || {};
  const name = text(body.name, LIMITS.name);
  const email = text(body.email, LIMITS.email).toLowerCase();
  const message = text(body.message, LIMITS.message);
  const phone = text(body.phone, LIMITS.phone);
  const company = text(body.company, LIMITS.company);
  const projectType = text(body.projectType, LIMITS.projectType);
  const budget = text(body.budget, LIMITS.budget);
  const location = text(body.location, LIMITS.location);

  if (name.length < 2) {
    res.status(400).json({ error: "Please enter your name." });
    return;
  }
  if (!EMAIL.test(email)) {
    res.status(400).json({ error: "Please enter a valid email address." });
    return;
  }
  if (message.length < 10) {
    res
      .status(400)
      .json({ error: "Please tell us a little more about the project." });
    return;
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO contact_submissions
         (name, email, phone, company, project_type, budget, location, message)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id`,
      [name, email, phone, company, projectType, budget, location, message],
    );
    console.log(`contact submission stored: #${rows[0].id}`);
    res.status(201).json({ ok: true, id: rows[0].id });
  } catch (error) {
    console.error("contact submission failed", error);
    res.status(500).json({
      error: "We could not store your enquiry. Please try again or email us.",
    });
  }
});

app.use("/api", (req, res) => {
  res.status(404).json({ error: "Not found" });
});

await initSchema();

const server = app.listen(PORT, "0.0.0.0", () => {
  console.log(`inquiry API listening on ${PORT}`);
});

const shutdown = async () => {
  server.close();
  await pool.end();
  process.exit(0);
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
