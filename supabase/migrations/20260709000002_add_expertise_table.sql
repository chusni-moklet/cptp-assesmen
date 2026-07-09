CREATE TABLE public.expertises (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE public.expertises DISABLE ROW LEVEL SECURITY;

ALTER TABLE public.students DROP COLUMN expertise;
ALTER TABLE public.students ADD COLUMN expertise_id UUID REFERENCES public.expertises(id) ON DELETE SET NULL;
