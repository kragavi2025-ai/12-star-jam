-- Database Schema for 12 JAM SCHOOL Website

-- 1. Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. CREATE EVENTS TABLE
CREATE TABLE IF NOT EXISTS public.events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    date DATE NOT NULL,
    time TEXT NOT NULL,
    location TEXT NOT NULL,
    category TEXT NOT NULL,
    image_path TEXT DEFAULT '/images/events/default-event.jpg',
    status TEXT NOT NULL DEFAULT 'draft', -- 'draft' or 'published'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for events
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- Create Policies for events
-- Public: can only read published events
CREATE POLICY "Allow public read-only of published events" ON public.events
    FOR SELECT USING (status = 'published');

-- Admins: can perform all actions
CREATE POLICY "Allow admin full access to events" ON public.events
    ALL USING (auth.role() = 'authenticated')
    WITH CHECK (auth.role() = 'authenticated');


-- 3. CREATE NEWS TABLE
CREATE TABLE IF NOT EXISTS public.news (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    description TEXT NOT NULL,
    date DATE NOT NULL,
    category TEXT NOT NULL,
    image_path TEXT DEFAULT '/images/news/default-news.jpg',
    status TEXT NOT NULL DEFAULT 'draft', -- 'draft' or 'published'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for news
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;

-- Create Policies for news
-- Public: can only read published news
CREATE POLICY "Allow public read-only of published news" ON public.news
    FOR SELECT USING (status = 'published');

-- Admins: can perform all actions
CREATE POLICY "Allow admin full access to news" ON public.news
    ALL USING (auth.role() = 'authenticated')
    WITH CHECK (auth.role() = 'authenticated');


-- 4. CREATE ANNOUNCEMENTS TABLE
CREATE TABLE IF NOT EXISTS public.announcements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    date DATE NOT NULL,
    link TEXT,
    status TEXT NOT NULL DEFAULT 'draft', -- 'draft' or 'published'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS for announcements
ALTER TABLE public.announcements ENABLE ROW LEVEL SECURITY;

-- Create Policies for announcements
-- Public: can only read published announcements
CREATE POLICY "Allow public read-only of published announcements" ON public.announcements
    FOR SELECT USING (status = 'published');

-- Admins: can perform all actions
CREATE POLICY "Allow admin full access to announcements" ON public.announcements
    ALL USING (auth.role() = 'authenticated')
    WITH CHECK (auth.role() = 'authenticated');

-- 5. FUNCTION TO UPDATE UPDATED_AT TIMESTAMP
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for automatic updated_at updates
CREATE TRIGGER trigger_update_events_updated_at
    BEFORE UPDATE ON public.events
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER trigger_update_news_updated_at
    BEFORE UPDATE ON public.news
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

CREATE TRIGGER trigger_update_announcements_updated_at
    BEFORE UPDATE ON public.announcements
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- 6. ADMIN VERIFICATION TABLE & HELPER
CREATE TABLE IF NOT EXISTS public.admin_users (
    user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Admins can view own admin record" ON public.admin_users;
CREATE POLICY "Admins can view own admin record" ON public.admin_users
    FOR SELECT USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false)
      OR EXISTS (
        SELECT 1 FROM public.admin_users au
        WHERE au.user_id = auth.uid()
      );
$$;

-- Seed existing admin account (replace email if different)
INSERT INTO public.admin_users (user_id, email)
SELECT id, email FROM auth.users
WHERE lower(email) = lower('12starjam26@gmail.com')
ON CONFLICT (user_id) DO NOTHING;

-- 7. CREATE COURSES TABLE
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    age_group TEXT NOT NULL DEFAULT '',
    duration TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    image_url TEXT DEFAULT '/images/program-toddler.jpg',
    status TEXT NOT NULL DEFAULT 'published',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read-only of published courses" ON public.courses;
DROP POLICY IF EXISTS "Allow admin full access to courses" ON public.courses;
DROP POLICY IF EXISTS "Public can read published courses" ON public.courses;
DROP POLICY IF EXISTS "Admins can read all courses" ON public.courses;
DROP POLICY IF EXISTS "Admins can insert courses" ON public.courses;
DROP POLICY IF EXISTS "Admins can update courses" ON public.courses;
DROP POLICY IF EXISTS "Admins can delete courses" ON public.courses;

CREATE POLICY "Public can read published courses" ON public.courses
    FOR SELECT
    USING (status = 'published');

CREATE POLICY "Admins can read all courses" ON public.courses
    FOR SELECT
    USING (public.is_admin());

CREATE POLICY "Admins can insert courses" ON public.courses
    FOR INSERT
    WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update courses" ON public.courses
    FOR UPDATE
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete courses" ON public.courses
    FOR DELETE
    USING (public.is_admin());

DROP TRIGGER IF EXISTS trigger_update_courses_updated_at ON public.courses;
CREATE TRIGGER trigger_update_courses_updated_at
    BEFORE UPDATE ON public.courses
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

INSERT INTO public.courses (title, age_group, duration, description, image_url, status, sort_order)
SELECT v.title, v.age_group, v.duration, v.description, v.image_url, 'published', v.sort_order
FROM (VALUES
    ('Play School (Montessori Education)', 'Age 2 to 3 Years', 'ICSE Syllabus', 'Gentle sensory play, music, motor coordination, and joyful social discovery in a nurturing Montessori space.', '/images/program-toddler.jpg', 1),
    ('Pre-KG', '3 to 4 Years', 'ICSE Syllabus', 'Hands-on Montessori materials for early language, storytelling, shapes, and confident independence.', '/images/program-primary.jpg', 2),
    ('LKG', '4 to 5 Years', 'ICSE Syllabus', 'Phonics readiness, early numeracy, creative arts, and curiosity-driven group exploration.', '/images/program-lower-elementary.jpg', 3),
    ('UKG', '5 to 6 Years', 'ICSE Syllabus', 'Strong primary-school readiness through reading fluency, logical math, and collaborative projects.', '/images/program-upper-elementary.jpg', 4)
) AS v(title, age_group, duration, description, image_url, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM public.courses LIMIT 1);

-- 8. EXTRACURRICULAR ACTIVITIES TABLE & STRICT ADMIN RLS
CREATE TABLE IF NOT EXISTS public.extracurricular_activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    heading TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    image_url TEXT NOT NULL DEFAULT '/images/outdoor-learning.jpg',
    status TEXT NOT NULL DEFAULT 'published',
    sort_order INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.extracurricular_activities ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can read published extracurricular activities" ON public.extracurricular_activities;
DROP POLICY IF EXISTS "Admins can read all extracurricular activities" ON public.extracurricular_activities;
DROP POLICY IF EXISTS "Admins can insert extracurricular activities" ON public.extracurricular_activities;
DROP POLICY IF EXISTS "Admins can update extracurricular activities" ON public.extracurricular_activities;
DROP POLICY IF EXISTS "Admins can delete extracurricular activities" ON public.extracurricular_activities;

CREATE POLICY "Public can read published extracurricular activities" ON public.extracurricular_activities
    FOR SELECT
    USING (status = 'published');

CREATE POLICY "Admins can read all extracurricular activities" ON public.extracurricular_activities
    FOR SELECT
    USING (public.is_admin());

CREATE POLICY "Admins can insert extracurricular activities" ON public.extracurricular_activities
    FOR INSERT
    WITH CHECK (public.is_admin());

CREATE POLICY "Admins can update extracurricular activities" ON public.extracurricular_activities
    FOR UPDATE
    USING (public.is_admin())
    WITH CHECK (public.is_admin());

CREATE POLICY "Admins can delete extracurricular activities" ON public.extracurricular_activities
    FOR DELETE
    USING (public.is_admin());

DROP TRIGGER IF EXISTS trigger_update_extracurricular_updated_at ON public.extracurricular_activities;
CREATE TRIGGER trigger_update_extracurricular_updated_at
    BEFORE UPDATE ON public.extracurricular_activities
    FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

NOTIFY pgrst, 'reload schema';
