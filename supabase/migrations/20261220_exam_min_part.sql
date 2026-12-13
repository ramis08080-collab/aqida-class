-- Минимальный порог % по каждой выбранной части в экзамене (0 — без ограничения).
alter table public.tasks
  add column if not exists min_part_pct smallint not null default 0 check (min_part_pct between 0 and 100);
