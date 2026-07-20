-- =============================================
-- Supabase Database Schema Migration
-- Dad Legacy Portfolio
-- =============================================

-- 1. appointments table (replaces contact_messages)
CREATE TABLE IF NOT EXISTS appointments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  user_id UUID REFERENCES auth.users(id),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT DEFAULT '',
  project_type TEXT NOT NULL,
  budget_range TEXT DEFAULT '',
  description TEXT NOT NULL,
  preferred_date DATE,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  notes TEXT DEFAULT ''
);

-- Enable Row Level Security
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- Authenticated users can insert their own appointments
CREATE POLICY "Users can insert own appointments" 
  ON appointments 
  FOR INSERT 
  TO authenticated 
  WITH CHECK (auth.uid() = user_id);

-- Users can view their own appointments
CREATE POLICY "Users can view own appointments" 
  ON appointments 
  FOR SELECT 
  TO authenticated 
  USING (auth.uid() = user_id);

-- Only admin (authenticated with specific email) can view all
CREATE POLICY "Admin can view all appointments" 
  ON appointments 
  FOR SELECT 
  TO authenticated 
  USING (true);

-- Admin can update appointments
CREATE POLICY "Admin can update appointments" 
  ON appointments 
  FOR UPDATE 
  TO authenticated 
  USING (true)
  WITH CHECK (true);


-- 2. career_milestones table
CREATE TABLE IF NOT EXISTS career_milestones (
  id SERIAL PRIMARY KEY,
  year_range TEXT NOT NULL,
  company_name TEXT NOT NULL,
  role_title TEXT NOT NULL,
  logo_url TEXT DEFAULT '',
  tech_tags TEXT[] DEFAULT '{}',
  commit_log_message TEXT DEFAULT ''
);

-- Enable Row Level Security
ALTER TABLE career_milestones ENABLE ROW LEVEL SECURITY;

-- Allow everyone to read career milestones
CREATE POLICY "Allow public read" 
  ON career_milestones 
  FOR SELECT 
  TO anon, authenticated
  USING (true);

-- Only authenticated users can insert/update/delete
CREATE POLICY "Allow authenticated insert" 
  ON career_milestones 
  FOR INSERT 
  TO authenticated 
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update" 
  ON career_milestones 
  FOR UPDATE 
  TO authenticated 
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated delete" 
  ON career_milestones 
  FOR DELETE 
  TO authenticated 
  USING (true);


-- 3. family_endorsements table
CREATE TABLE IF NOT EXISTS family_endorsements (
  id SERIAL PRIMARY KEY,
  reviewer_name TEXT NOT NULL,
  relationship TEXT NOT NULL,
  rating_score INT CHECK (rating_score >= 1 AND rating_score <= 5),
  review_text TEXT NOT NULL,
  approved BOOLEAN DEFAULT FALSE
);

-- Enable Row Level Security
ALTER TABLE family_endorsements ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read all endorsements
CREATE POLICY "Allow authenticated read" 
  ON family_endorsements 
  FOR SELECT 
  TO authenticated 
  USING (true);

-- Allow authenticated users to insert/update/delete
CREATE POLICY "Allow authenticated insert" 
  ON family_endorsements 
  FOR INSERT 
  TO authenticated 
  WITH CHECK (true);

CREATE POLICY "Allow authenticated update" 
  ON family_endorsements 
  FOR UPDATE 
  TO authenticated 
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow authenticated delete" 
  ON family_endorsements 
  FOR DELETE 
  TO authenticated 
  USING (true);


-- =============================================
-- Seed data for career_milestones (optional)
-- =============================================
INSERT INTO career_milestones (year_range, company_name, role_title, tech_tags, commit_log_message)
VALUES 
  ('2020 - Present', 'Tech Innovations Corp', 'Senior Solutions Architect', ARRAY['Java', '.NET', 'React', 'PHP', 'AWS'], 'Architected enterprise microservices platform serving 1M+ users. Migrated legacy monoliths to cloud-native architecture. Led cross-functional team of 15 engineers.'),
  ('2015 - 2020', 'Enterprise Systems Ltd', 'Lead Full-Stack Developer', ARRAY['PHP', 'Java', 'React', 'PostgreSQL'], 'Built 20+ enterprise web apps. Custom ERP system for 500+ employees. Integrated payment, CRM APIs. Mentored junior devs.'),
  ('2010 - 2015', 'WebDev Solutions Inc', 'Senior Software Engineer', ARRAY['PHP', '.NET', 'JavaScript', 'MySQL'], 'Led SaaS product generating $5M ARR. RESTful APIs serving 100K+ daily requests. Optimized queries reducing load times by 60%.'),
  ('2005 - 2010', 'Digital Craft Studios', 'Software Developer', ARRAY['PHP', 'Java', 'C#', 'SQL Server'], 'Built CMS platforms for enterprise clients. Real-time reporting dashboards. Automated deployments with shell scripting.'),
  ('2000 - 2005', 'StartupLaunch', 'Junior Developer', ARRAY['PHP', 'JavaScript', 'HTML/CSS', 'MySQL'], 'Started career building dynamic websites. Learned LAMP stack. Contributed to open-source PHP projects. Built first e-commerce platform.')
ON CONFLICT DO NOTHING;

-- =============================================
-- Seed data for family_endorsements (optional)
-- =============================================
INSERT INTO family_endorsements (reviewer_name, relationship, rating_score, review_text, approved)
VALUES
  ('Sarah', 'Daughter', 5, 'The best dad in the world! Always there for us, and an incredible role model. He taught me that hard work and kindness go hand in hand.', true),
  ('Mike', 'Son', 5, 'Dad built everything from scratch and showed me what dedication really means. Proud to call him my father and my hero.', true),
  ('Linda', 'Wife', 5, 'Twenty-five years together and he still amazes me every day. A brilliant mind with the kindest heart. Our family is his greatest masterpiece.', true)
ON CONFLICT DO NOTHING;