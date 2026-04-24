ALTER TABLE public.projects ADD COLUMN IF NOT EXISTS sort_order INTEGER NOT NULL DEFAULT 0;
CREATE INDEX IF NOT EXISTS idx_projects_sort_order ON public.projects(sort_order);
-- Initialize existing rows by created_at order
WITH ordered AS (
  SELECT id, ROW_NUMBER() OVER (ORDER BY created_at DESC) AS rn
  FROM public.projects
)
UPDATE public.projects p SET sort_order = ordered.rn
FROM ordered WHERE p.id = ordered.id AND p.sort_order = 0;