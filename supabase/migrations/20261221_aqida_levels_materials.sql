-- Расширение уровней (частей) до 1..200 для курса «Класс ‘Акиды», добавление groups.level и таблицы materials.

-- 1. Разрешаем уровни 1..200 в таблице tasks
alter table public.tasks drop constraint if exists tasks_level_check;
alter table public.tasks add constraint tasks_level_check check (level between 1 and 200);

-- 2. Разрешаем уровни 1..200 в функции lesson_submit
do $$
declare
  d text;
  n text;
begin
  select pg_get_functiondef('public.lesson_submit(uuid,text,smallint,smallint,smallint,smallint,smallint,boolean)'::regprocedure) into d;
  n := replace(d, 'not (p_level between 1 and 4 or p_level between 11 and 13 or p_level between 21 and 23)', 'not (p_level between 1 and 200)');
  n := replace(n, '(p_level between 1 and 4 or p_level between 11 and 13 or p_level between 21 and 23)', '(p_level between 1 and 200)');
  if n <> d then
    execute n;
  end if;
end $$;

-- 3. Текущая часть группы (для панели учителя)
alter table public.groups
  add column if not exists level smallint not null default 1 check (level between 1 and 200);

-- 4. Таблица материалов группы (вкладка «Материал»)
create table if not exists public.materials (
  id uuid primary key default gen_random_uuid(),
  group_id uuid not null references public.groups on delete cascade,
  teacher_id uuid not null default auth.uid() references public.profiles on delete cascade,
  title text not null check (length(trim(title)) between 1 and 160),
  kind text not null default 'note' check (kind in ('note', 'link', 'pdf', 'audio', 'video')),
  level smallint check (level is null or level between 1 and 200),
  url text not null default '',
  body text not null default '' check (length(body) <= 4000),
  created_at timestamptz not null default now()
);

alter table public.materials enable row level security;

drop policy if exists "материалы: учитель или ученик группы" on public.materials;
create policy "материалы: учитель или ученик группы" on public.materials
  for select using (private.owns_group(group_id) or private.in_group(group_id));

drop policy if exists "материалы: создаёт учитель группы" on public.materials;
create policy "материалы: создаёт учитель группы" on public.materials
  for insert with check (teacher_id = auth.uid() and private.owns_group(group_id));

drop policy if exists "материалы: удаляет учитель группы" on public.materials;
create policy "материалы: удаляет учитель группы" on public.materials
  for delete using (private.owns_group(group_id));
