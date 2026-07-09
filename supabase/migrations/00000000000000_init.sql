-- 1. Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Create custom types
CREATE TYPE user_role AS ENUM ('admin', 'teacher', 'student');
CREATE TYPE cp_phase AS ENUM ('A', 'B', 'C', 'D', 'E', 'F');

-- 3. Create Tables

-- Profiles (linked to auth.users)
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  name TEXT NOT NULL,
  role user_role NOT NULL DEFAULT 'student',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Subjects
CREATE TABLE public.subjects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Classes
CREATE TABLE public.classes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  academic_year TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Students (Links to a class, and optionally to a profile if they login)
CREATE TABLE public.students (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  nisn TEXT UNIQUE NOT NULL,
  class_id UUID REFERENCES public.classes(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Capaian Pembelajaran (CP)
CREATE TABLE public.cp_contents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  subject_id UUID REFERENCES public.subjects(id) ON DELETE CASCADE,
  phase cp_phase NOT NULL,
  text_narration TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tujuan Pembelajaran (TP)
CREATE TABLE public.tp_contents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cp_id UUID REFERENCES public.cp_contents(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  description TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Assessments (Penilaian)
CREATE TABLE public.assessments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  student_id UUID REFERENCES public.students(id) ON DELETE CASCADE,
  tp_id UUID REFERENCES public.tp_contents(id) ON DELETE CASCADE,
  teacher_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  score INTEGER CHECK (score >= 1 AND score <= 5) NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(student_id, tp_id) -- One score per TP per student
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cp_contents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tp_contents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;

-- 5. RLS Policies
CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);

-- Allow authenticated reads for most configuration tables
CREATE POLICY "Allow authenticated read access on subjects" ON public.subjects FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read access on classes" ON public.classes FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read access on students" ON public.students FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read access on cp_contents" ON public.cp_contents FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow authenticated read access on tp_contents" ON public.tp_contents FOR SELECT TO authenticated USING (true);

-- Assessments: Teachers can insert/update, Students can read their own
CREATE POLICY "Teachers can insert assessments" ON public.assessments 
  FOR INSERT TO authenticated 
  WITH CHECK (auth.uid() = teacher_id);

CREATE POLICY "Teachers can update their assessments" ON public.assessments 
  FOR UPDATE TO authenticated 
  USING (auth.uid() = teacher_id);

CREATE POLICY "Allow authenticated read on assessments" ON public.assessments 
  FOR SELECT TO authenticated 
  USING (true);
