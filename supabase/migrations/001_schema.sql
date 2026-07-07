-- ─────────────────────────────────────────────────────────────────────────────
-- ar-hakim.com portfolio — schema
-- Run in: Supabase Dashboard → SQL Editor
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS services (
  id              TEXT PRIMARY KEY,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  popular         BOOLEAN NOT NULL DEFAULT FALSE,
  icon_name       TEXT NOT NULL,
  name_en         TEXT NOT NULL,
  name_id         TEXT NOT NULL,
  description_en  TEXT NOT NULL,
  description_id  TEXT NOT NULL,
  duration        TEXT NOT NULL,
  price_display   TEXT NOT NULL,
  tagline_en      TEXT,
  tagline_id      TEXT,
  long_desc_en    TEXT,
  long_desc_id    TEXT,
  includes_en     JSONB NOT NULL DEFAULT '[]',
  includes_id     JSONB NOT NULL DEFAULT '[]',
  suitable_en     JSONB NOT NULL DEFAULT '[]',
  suitable_id     JSONB NOT NULL DEFAULT '[]',
  not_suitable_en JSONB,
  not_suitable_id JSONB,
  deliverables_en JSONB NOT NULL DEFAULT '[]',
  deliverables_id JSONB NOT NULL DEFAULT '[]',
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS service_process_steps (
  id             SERIAL PRIMARY KEY,
  service_id     TEXT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  step_label     TEXT NOT NULL,
  title_en       TEXT NOT NULL,
  title_id       TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_id TEXT NOT NULL,
  sort_order     INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS service_pricing_tiers (
  id         SERIAL PRIMARY KEY,
  service_id TEXT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  label_en   TEXT NOT NULL,
  label_id   TEXT NOT NULL,
  price      TEXT NOT NULL,
  note_en    TEXT,
  note_id    TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS service_faqs (
  id          SERIAL PRIMARY KEY,
  service_id  TEXT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
  question_en TEXT NOT NULL,
  question_id TEXT NOT NULL,
  answer_en   TEXT NOT NULL,
  answer_id   TEXT NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS global_faqs (
  id          SERIAL PRIMARY KEY,
  question_en TEXT NOT NULL,
  question_id TEXT NOT NULL,
  answer_en   TEXT NOT NULL,
  answer_id   TEXT NOT NULL,
  sort_order  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS long_term_services (
  id             TEXT PRIMARY KEY,
  sort_order     INTEGER NOT NULL DEFAULT 0,
  icon_name      TEXT NOT NULL,
  name_en        TEXT NOT NULL,
  name_id        TEXT NOT NULL,
  description_en TEXT NOT NULL,
  description_id TEXT NOT NULL,
  details_en     JSONB NOT NULL DEFAULT '[]',
  details_id     JSONB NOT NULL DEFAULT '[]'
);

CREATE TABLE IF NOT EXISTS long_term_pricing (
  id         SERIAL PRIMARY KEY,
  service_id TEXT NOT NULL REFERENCES long_term_services(id) ON DELETE CASCADE,
  label_en   TEXT NOT NULL,
  label_id   TEXT NOT NULL,
  price      TEXT NOT NULL,
  note_en    TEXT,
  note_id    TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS projects (
  id              TEXT PRIMARY KEY,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  featured        BOOLEAN NOT NULL DEFAULT FALSE,
  category        TEXT NOT NULL,
  title           TEXT NOT NULL,
  year            TEXT NOT NULL,
  client_en       TEXT NOT NULL,
  client_id       TEXT NOT NULL,
  description_en  TEXT NOT NULL,
  description_id  TEXT NOT NULL,
  challenge_en    TEXT NOT NULL,
  challenge_id    TEXT NOT NULL,
  result_en       TEXT NOT NULL,
  result_id       TEXT NOT NULL,
  tech            JSONB NOT NULL DEFAULT '[]',
  image_url       TEXT,
  image_alt       TEXT,
  live_url        TEXT,
  repo_url        TEXT,
  is_confidential BOOLEAN NOT NULL DEFAULT FALSE,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS testimonials (
  id              SERIAL PRIMARY KEY,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  name            TEXT NOT NULL,
  role_en         TEXT NOT NULL,
  role_id         TEXT NOT NULL,
  avatar_initials TEXT NOT NULL,
  rating          INTEGER NOT NULL DEFAULT 5,
  quote_en        TEXT NOT NULL,
  quote_id        TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS experiences (
  id              SERIAL PRIMARY KEY,
  sort_order      INTEGER NOT NULL DEFAULT 0,
  company         TEXT NOT NULL,
  role_en         TEXT NOT NULL,
  role_id         TEXT NOT NULL,
  employment_type TEXT NOT NULL,
  period          TEXT NOT NULL,
  duration_en     TEXT NOT NULL,
  duration_id     TEXT NOT NULL,
  location        TEXT NOT NULL,
  is_current      BOOLEAN NOT NULL DEFAULT FALSE,
  summary_en      TEXT NOT NULL,
  summary_id      TEXT NOT NULL,
  highlights_en   JSONB NOT NULL DEFAULT '[]',
  highlights_id   JSONB NOT NULL DEFAULT '[]',
  tech            JSONB NOT NULL DEFAULT '[]'
);

-- ── Row Level Security — public read ─────────────────────────────────────────

ALTER TABLE services              ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_process_steps ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_pricing_tiers ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_faqs          ENABLE ROW LEVEL SECURITY;
ALTER TABLE global_faqs           ENABLE ROW LEVEL SECURITY;
ALTER TABLE long_term_services    ENABLE ROW LEVEL SECURITY;
ALTER TABLE long_term_pricing     ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects              ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials          ENABLE ROW LEVEL SECURITY;
ALTER TABLE experiences           ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public_read_services"           ON services              FOR SELECT USING (true);
CREATE POLICY "public_read_service_steps"      ON service_process_steps FOR SELECT USING (true);
CREATE POLICY "public_read_service_pricing"    ON service_pricing_tiers FOR SELECT USING (true);
CREATE POLICY "public_read_service_faqs"       ON service_faqs          FOR SELECT USING (true);
CREATE POLICY "public_read_global_faqs"        ON global_faqs           FOR SELECT USING (true);
CREATE POLICY "public_read_long_term_services" ON long_term_services    FOR SELECT USING (true);
CREATE POLICY "public_read_long_term_pricing"  ON long_term_pricing     FOR SELECT USING (true);
CREATE POLICY "public_read_projects"           ON projects              FOR SELECT USING (true);
CREATE POLICY "public_read_testimonials"       ON testimonials          FOR SELECT USING (true);
CREATE POLICY "public_read_experiences"        ON experiences           FOR SELECT USING (true);
