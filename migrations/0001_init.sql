CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  url TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ip_hash TEXT
);

INSERT INTO projects (slug, title, summary, url)
VALUES
  ('edge-feedback-board', 'Edge Feedback Board', 'Realtime feedback board using Durable Objects and WebSockets.', 'https://example.com/feedback'),
  ('d1-recipe-vault', 'D1 Recipe Vault', 'Recipe storage app with search and category filters on D1.', 'https://example.com/recipes'),
  ('r2-media-gallery', 'R2 Media Gallery', 'Image gallery with signed upload URLs and R2 object storage.', 'https://example.com/gallery')
ON CONFLICT(slug) DO NOTHING;