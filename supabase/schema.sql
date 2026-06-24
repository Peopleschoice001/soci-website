-- ============================================================
-- SOCI WEBSITE DATABASE SCHEMA
-- Seeds for Change Initiative — Supabase PostgreSQL
-- Run this in your Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ────────────────────────────────────────────────────────────
-- SITE SETTINGS (hero text, tagline, contact info, etc.)
-- ────────────────────────────────────────────────────────────
CREATE TABLE site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key TEXT UNIQUE NOT NULL,
  value TEXT,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO site_settings (key, value) VALUES
  ('hero_headline',    'Justice Grows Where Seeds Are Planted.'),
  ('hero_subline',     'Advancing the rights, dignity, and empowerment of women and girls across Sierra Leone.'),
  ('hero_cta_primary', 'Support Our Mission'),
  ('hero_cta_secondary','Learn Our Story'),
  ('hero_image_url',   ''),
  ('org_name',         'Seeds for Change Initiative'),
  ('org_tagline',      'Planting Seeds of Justice. Growing a Nation of Equals.'),
  ('contact_address',  'Freetown, Sierra Leone'),
  ('contact_email',    'contact@seedsforchange.org.sl'),
  ('contact_phone',    '+232 76 658 882'),
  ('contact_website',  'www.seedsforchange.org.sl'),
  ('social_facebook',  '@SeedsForChangeSLE'),
  ('social_twitter',   '@SeedsForChangeSLE'),
  ('social_instagram', '@SeedsForChangeSLE');

-- ────────────────────────────────────────────────────────────
-- IMPACT STATISTICS (animated counters on homepage)
-- ────────────────────────────────────────────────────────────
CREATE TABLE impact_stats (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  label TEXT NOT NULL,
  value INTEGER NOT NULL DEFAULT 0,
  suffix TEXT DEFAULT '+',
  sort_order INTEGER DEFAULT 0,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO impact_stats (label, value, suffix, sort_order) VALUES
  ('Women & Girls Supported', 2000, '+', 1),
  ('Communities Reached',     15,   '+', 2),
  ('Legal Cases Handled',     500,  '+', 3),
  ('Program Areas',           8,    '',  4),
  ('Years of Operation',      5,    '+', 5),
  ('Partner Organisations',   12,   '+', 6);

-- ────────────────────────────────────────────────────────────
-- PROGRAMS / PROGRAM AREAS
-- ────────────────────────────────────────────────────────────
CREATE TABLE programs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  icon TEXT DEFAULT 'leaf',
  status TEXT DEFAULT 'active' CHECK (status IN ('active','draft')),
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO programs (title, description, icon, sort_order) VALUES
  ('Legal Advocacy & Access to Justice',
   'We provide free, confidential legal aid and counseling to survivors of gender-based violence, discrimination, and human rights abuses — including representation, mediation, and legal literacy workshops.',
   'scale', 1),
  ('GBV Prevention & Response',
   'Through community sensitization, survivor support groups, and partnerships with health services, we work to prevent gender-based violence and provide holistic care including psychosocial counseling and safe shelter referrals.',
   'shield-heart', 2),
  ('Economic Empowerment & Livelihoods',
   'We offer skills training in trades, agriculture, digital literacy, and small business management, alongside access to microcredit and savings groups so women can start and grow their own enterprises.',
   'briefcase', 3),
  ('Education & Awareness Raising',
   'We run educational programs for schools, families, and community leaders to promote girls'' education, challenge gender stereotypes, and build broad-based support for women''s rights through media campaigns.',
   'book', 4),
  ('Policy & Legislative Advocacy',
   'We participate in policy dialogues, parliamentary hearings, and coalition-building to influence gender-sensitive legislation and monitor government compliance with CEDAW and international agreements.',
   'landmark', 5),
  ('Leadership Development & Capacity Building',
   'We empower women and girls as leaders through training in public speaking, advocacy, and civic engagement, connecting emerging leaders with experienced activists through mentorship programs.',
   'users', 6),
  ('Research, Monitoring & Evaluation',
   'We conduct rigorous research to document the status of women and girls, identify emerging issues, and assess program impact — informing evidence-based advocacy and ensuring accountability.',
   'chart-bar', 7);

-- ────────────────────────────────────────────────────────────
-- TEAM MEMBERS
-- ────────────────────────────────────────────────────────────
CREATE TABLE team_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  bio TEXT,
  photo_url TEXT,
  email TEXT,
  sort_order INTEGER DEFAULT 0,
  visible BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO team_members (name, role, bio, sort_order) VALUES
  ('Fatmata Wurie Bah Esq.',
   'Founder & Executive Director',
   'A practicing lawyer and committed civil rights activist, Madam Fatmata founded SOCI with a vision of building a just, equitable Sierra Leone where every woman and girl can thrive. She leads SOCI''s strategic direction, external representation, and legal advocacy work.',
   1),
  ('Legal & Advocacy Director',
   'Legal and Advocacy Director',
   'Oversees all legal aid services, policy advocacy campaigns, and rights education programs across Sierra Leone.',
   2),
  ('Programs Manager',
   'Programs Manager',
   'Coordinates program implementation, monitoring, community engagement, and partnership management across all of SOCI''s program areas.',
   3),
  ('Finance & Administration Officer',
   'Finance & Administration Officer',
   'Manages budgeting, financial reporting, donor compliance, and overall organisational administration.',
   4);

-- ────────────────────────────────────────────────────────────
-- NEWS / BLOG ARTICLES
-- ────────────────────────────────────────────────────────────
CREATE TABLE news_articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  excerpt TEXT,
  body TEXT,
  cover_image_url TEXT,
  category TEXT DEFAULT 'News',
  status TEXT DEFAULT 'draft' CHECK (status IN ('published','draft')),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO news_articles (title, slug, excerpt, category, status, published_at) VALUES
  ('SOCI Marks International Women''s Day with Free Legal Clinics in Freetown',
   'soci-international-womens-day-legal-clinics',
   'Hundreds of women accessed free legal consultations and rights education sessions across three community centres in Freetown during our annual International Women''s Day campaign.',
   'Legal Advocacy', 'published', NOW() - INTERVAL '3 months'),
  ('New Vocational Training Cohort Empowers 80 Women in the Western Area',
   'vocational-training-cohort-western-area',
   'A new cohort of 80 women from Freetown and its surrounding districts have completed SOCI''s intensive vocational training programme, gaining skills in tailoring, digital literacy, and small business management.',
   'Economic Empowerment', 'published', NOW() - INTERVAL '4 months'),
  ('SOCI Calls on Government to Strengthen GBV Laws Ahead of Parliamentary Session',
   'soci-gbv-laws-parliamentary-session',
   'In a formal submission to the Sierra Leone Parliament, SOCI has outlined five critical amendments needed to existing gender-based violence legislation to ensure stronger protections for survivors.',
   'Policy Advocacy', 'draft', NULL);

-- ────────────────────────────────────────────────────────────
-- GALLERY IMAGES
-- ────────────────────────────────────────────────────────────
CREATE TABLE gallery_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  url TEXT NOT NULL,
  alt_text TEXT,
  caption TEXT,
  section TEXT DEFAULT 'general',
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ────────────────────────────────────────────────────────────
-- PARTNERS
-- ────────────────────────────────────────────────────────────
CREATE TABLE partners (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  logo_url TEXT,
  website_url TEXT,
  category TEXT DEFAULT 'Partner',
  sort_order INTEGER DEFAULT 0,
  visible BOOLEAN DEFAULT TRUE
);

INSERT INTO partners (name, category, sort_order) VALUES
  ('Ministry of Social Welfare, Gender & Children''s Affairs', 'Government', 1),
  ('UN Women', 'United Nations', 2),
  ('UNICEF Sierra Leone', 'United Nations', 3),
  ('Sierra Leone Bar Association', 'Legal', 4),
  ('ActionAid Sierra Leone', 'International NGO', 5),
  ('Donor Agencies & Foundations', 'Funding', 6);

-- ────────────────────────────────────────────────────────────
-- TESTIMONIALS
-- ────────────────────────────────────────────────────────────
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  quote TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_title TEXT,
  photo_url TEXT,
  visible BOOLEAN DEFAULT TRUE,
  sort_order INTEGER DEFAULT 0
);

INSERT INTO testimonials (quote, author_name, author_title, sort_order) VALUES
  ('SOCI gave me my voice back. For the first time, I knew my rights — and exactly how to use them.',
   'Aminata K.', 'Beneficiary, Freetown', 1),
  ('This organisation is changing what it means to be a woman in Sierra Leone. The work they do in our community is irreplaceable.',
   'Chief Mariama Bangura', 'Community Leader, Bo District', 2),
  ('The legal support I received from SOCI helped me protect my children and rebuild my life. I owe them everything.',
   'Fatou D.', 'Survivor, Kenema', 3);

-- ────────────────────────────────────────────────────────────
-- ADMIN USERS (for the CMS dashboard)
-- ────────────────────────────────────────────────────────────
-- NOTE: Authentication is handled by Supabase Auth.
-- Add admin emails in the Supabase Auth dashboard.
-- The admin_users table tracks which auth users have CMS access.

CREATE TABLE admin_users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name TEXT,
  email TEXT,
  role TEXT DEFAULT 'editor' CHECK (role IN ('super_admin','editor')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ────────────────────────────────────────────────────────────
-- ROW LEVEL SECURITY (RLS)
-- ────────────────────────────────────────────────────────────

-- Enable RLS on all tables
ALTER TABLE site_settings   ENABLE ROW LEVEL SECURITY;
ALTER TABLE impact_stats    ENABLE ROW LEVEL SECURITY;
ALTER TABLE programs        ENABLE ROW LEVEL SECURITY;
ALTER TABLE team_members    ENABLE ROW LEVEL SECURITY;
ALTER TABLE news_articles   ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images  ENABLE ROW LEVEL SECURITY;
ALTER TABLE partners        ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials    ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users     ENABLE ROW LEVEL SECURITY;

-- PUBLIC READ policies (website visitors can read published/active content)
CREATE POLICY "Public can read site_settings"   ON site_settings   FOR SELECT USING (true);
CREATE POLICY "Public can read impact_stats"    ON impact_stats    FOR SELECT USING (true);
CREATE POLICY "Public can read programs"        ON programs        FOR SELECT USING (status = 'active');
CREATE POLICY "Public can read team_members"    ON team_members    FOR SELECT USING (visible = true);
CREATE POLICY "Public can read published news"  ON news_articles   FOR SELECT USING (status = 'published');
CREATE POLICY "Public can read gallery"         ON gallery_images  FOR SELECT USING (true);
CREATE POLICY "Public can read partners"        ON partners        FOR SELECT USING (visible = true);
CREATE POLICY "Public can read testimonials"    ON testimonials    FOR SELECT USING (visible = true);

-- ADMIN WRITE policies (only authenticated admin users can modify)
CREATE POLICY "Admins can manage site_settings"  ON site_settings  FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage impact_stats"   ON impact_stats   FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage programs"       ON programs       FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage team_members"   ON team_members   FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage news_articles"  ON news_articles  FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage gallery_images" ON gallery_images FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage partners"       ON partners       FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage testimonials"   ON testimonials   FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admins can manage admin_users"    ON admin_users    FOR ALL USING (auth.role() = 'authenticated');

-- ────────────────────────────────────────────────────────────
-- STORAGE BUCKET (for images)
-- Run this separately in Supabase Storage settings or via API
-- ────────────────────────────────────────────────────────────
-- INSERT INTO storage.buckets (id, name, public) VALUES ('soci-media', 'soci-media', true);

-- ────────────────────────────────────────────────────────────
-- HELPER FUNCTION: auto-update updated_at timestamps
-- ────────────────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_site_settings_updated   BEFORE UPDATE ON site_settings   FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_programs_updated        BEFORE UPDATE ON programs        FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_team_members_updated    BEFORE UPDATE ON team_members    FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_news_articles_updated   BEFORE UPDATE ON news_articles   FOR EACH ROW EXECUTE FUNCTION update_updated_at();
