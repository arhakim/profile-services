-- ─────────────────────────────────────────────────────────────────────────────
-- ar-hakim.com — profile links & contact info
-- Run in: Supabase Dashboard → SQL Editor
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS profile_links (
  id          SERIAL PRIMARY KEY,
  key         TEXT NOT NULL UNIQUE,   -- machine-readable key, e.g. "github", "whatsapp"
  label       TEXT NOT NULL,          -- display label, e.g. "GitHub"
  url         TEXT NOT NULL,          -- full URL or tel/mailto URI
  icon_name   TEXT NOT NULL,          -- lucide icon name used in the UI
  category    TEXT NOT NULL DEFAULT 'social',
              -- 'social'   : GitHub, GitLab, LinkedIn, Twitter/X
              -- 'contact'  : WhatsApp, Telegram, Email
              -- 'freelance': Upwork, Sribulancer, Projects.co.id, Fastwork
              -- 'resume'   : downloadable CV
  visible     BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order  INTEGER NOT NULL DEFAULT 0,
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE profile_links ENABLE ROW LEVEL SECURITY;
CREATE POLICY "public_read_profile_links" ON profile_links FOR SELECT USING (true);

-- ── seed data ─────────────────────────────────────────────────────────────────

INSERT INTO profile_links (key, label, url, icon_name, category, sort_order) VALUES
-- Social / code
('github',       'GitHub',            'https://github.com/arhakim',          'Github',     'social',    1),
('gitlab',       'GitLab',            'https://gitlab.com/arhakim',          'Gitlab',     'social',    2),
('linkedin',     'LinkedIn',          'https://linkedin.com/in/arhakim',     'Linkedin',   'social',    3),

-- Contact
('whatsapp',     'WhatsApp',          'https://wa.me/6281234567890',         'MessageCircle', 'contact', 1),
('email',        'Email',             'mailto:andri@ar-hakim.com',           'Mail',       'contact',   2),
('telegram',     'Telegram',          'https://t.me/arhakim',                'Send',       'contact',   3),

-- Freelance platforms
('upwork',       'Upwork',            'https://upwork.com',                  'ExternalLink','freelance', 1),
('sribulancer',  'Sribulancer',       'https://sribulancer.com',             'ExternalLink','freelance', 2),
('projects_id',  'Projects.co.id',    'https://projects.co.id',             'ExternalLink','freelance', 3),
('fastwork',     'Fastwork',          'https://fastwork.id',                 'ExternalLink','freelance', 4),

-- Resume
('resume',       'Download Resume',   '/resume-andri-rahman-hakim.pdf',      'Download',   'resume',    1);
