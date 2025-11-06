CREATE TABLE IF NOT EXISTS sessions (
  id SERIAL PRIMARY KEY,
  started_at TIMESTAMP DEFAULT NOW(),
  ended_at TIMESTAMP,
  task TEXT,
  duration_min INTEGER,
  result TEXT,
  reason TEXT,
  notes TEXT
);
