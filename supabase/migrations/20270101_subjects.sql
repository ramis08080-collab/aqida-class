-- Независимые разделы обучения (идемпотентная миграция — можно запускать повторно):
--   'aqida'       (уровни 1–500)     — ‘Акида
--   'fiqh'        (уровни 501–1000)  — Фикх
--   'hadith'      (уровни 1001–1500) — Хадис
--   'usul_fiqh'   (уровни 1501–2000) — Основы фикха
--   'qawaid_fiqh' (уровни 2001–2500) — Правила фикха
--   'mustalah'    (уровни 2501–3000) — Терминология хадисов
-- Группы общие, а обучение, очки (XP), серия, дневная норма, SRS-повторение, задания, материалы и рейтинг — строго раздельные по каждому разделу.

create or replace function private.level_subject(p_level int) returns text
language sql immutable as $$
  select case
    when p_level between 501 and 1000 then 'fiqh'
    when p_level between 1001 and 1500 then 'hadith'
    when p_level between 1501 and 2000 then 'usul_fiqh'
    when p_level between 2001 and 2500 then 'qawaid_fiqh'
    when p_level between 2501 and 3000 then 'mustalah'
    else 'aqida'
  end
$$;

-- 1. Расширяем допустимый диапазон уровней (1..3000)
alter table public.tasks drop constraint if exists tasks_level_check;
alter table public.tasks add constraint tasks_level_check check (level between 1 and 3000);

alter table public.groups drop constraint if exists groups_level_check;
alter table public.groups add constraint groups_level_check check (level between 1 and 3000);

alter table public.materials drop constraint if exists materials_level_check;
alter table public.materials add constraint materials_level_check check (level is null or level between 1 and 3000);

-- 2. Добавляем/обновляем столбец subject и ограничения во всех рабочих таблицах
alter table public.xp_log add column if not exists subject text not null default 'aqida';
alter table public.xp_log drop constraint if exists xp_log_subject_check;
alter table public.xp_log add constraint xp_log_subject_check check (subject in ('aqida','fiqh','usul_fiqh','qawaid_fiqh','hadith','mustalah'));
create index if not exists xp_log_student_subject_day on public.xp_log (student_id, subject, day);

alter table public.question_progress add column if not exists subject text not null default 'aqida';
alter table public.question_progress drop constraint if exists question_progress_subject_check;
alter table public.question_progress add constraint question_progress_subject_check check (subject in ('aqida','fiqh','usul_fiqh','qawaid_fiqh','hadith','mustalah'));
create index if not exists question_progress_sub_due on public.question_progress (student_id, subject, due);

alter table public.daily_log add column if not exists subject text not null default 'aqida';
alter table public.daily_log drop constraint if exists daily_log_subject_check;
alter table public.daily_log add constraint daily_log_subject_check check (subject in ('aqida','fiqh','usul_fiqh','qawaid_fiqh','hadith','mustalah'));
alter table public.daily_log drop constraint if exists daily_log_pkey;
alter table public.daily_log add primary key (student_id, subject, day);

alter table public.tasks add column if not exists subject text not null default 'aqida';
alter table public.tasks drop constraint if exists tasks_subject_check;
alter table public.tasks add constraint tasks_subject_check check (subject in ('aqida','fiqh','usul_fiqh','qawaid_fiqh','hadith','mustalah'));
update public.tasks set subject = private.level_subject(level) where subject = 'aqida' and level > 500;

alter table public.materials add column if not exists subject text not null default 'aqida';
alter table public.materials drop constraint if exists materials_subject_check;
alter table public.materials add constraint materials_subject_check check (subject in ('aqida','fiqh','usul_fiqh','qawaid_fiqh','hadith','mustalah'));
update public.materials set subject = private.level_subject(level) where level is not null and level > 500;

-- 3. Раздельная статистика (очки, серия, последняя активность, дневная норма) по каждому разделу
create table if not exists public.subject_stats (
  student_id uuid not null references public.profiles on delete cascade,
  subject text not null,
  xp integer not null default 0,
  streak integer not null default 0,
  last_active date,
  daily_goal int not null default 15 check (daily_goal in (10,15,20,30)),
  primary key (student_id, subject)
);
alter table public.subject_stats drop constraint if exists subject_stats_subject_check;
alter table public.subject_stats add constraint subject_stats_subject_check check (subject in ('aqida','fiqh','usul_fiqh','qawaid_fiqh','hadith','mustalah'));

-- Переносим текущие показатели всех пользователей в раздел 'aqida'
insert into public.subject_stats(student_id, subject, xp, streak, last_active, daily_goal)
select id, 'aqida', xp, streak, last_active, coalesce(daily_goal, 15)
from public.profiles
on conflict (student_id, subject) do nothing;

alter table public.subject_stats enable row level security;
drop policy if exists "статистика раздела: своя или ученика" on public.subject_stats;
create policy "статистика раздела: своя или ученика" on public.subject_stats for select
  using (student_id = auth.uid() or private.teaches(student_id) or private.is_teacher());

-- 4. Начисление XP и серии строго внутри раздела
create or replace function private.grant_xp(u uuid, p_source text, p_ref text, p_amount int, p_subject text default 'aqida') returns void
language plpgsql security definer set search_path=public as $$
declare d date := private.local_today(u); v_sub text := coalesce(p_subject, 'aqida'); last_d date;
begin
  if p_amount <= 0 then return; end if;
  if v_sub not in ('aqida','fiqh','usul_fiqh','qawaid_fiqh','hadith','mustalah') then v_sub := 'aqida'; end if;
  insert into xp_log(student_id, day, source, ref, amount, subject)
    values (u, d, p_source, p_ref, p_amount, v_sub);
  insert into subject_stats(student_id, subject, xp, streak, last_active)
    values (u, v_sub, p_amount, 1, d)
  on conflict (student_id, subject) do update set
    xp = subject_stats.xp + p_amount,
    streak = case when subject_stats.last_active = d then subject_stats.streak
                  when subject_stats.last_active = d - 1 then subject_stats.streak + 1
                  else 1 end,
    last_active = d;
  if v_sub = 'aqida' then
    select last_active into last_d from profiles where id = u;
    update profiles set xp = xp + p_amount,
      streak = case when last_d = d then streak when last_d = d - 1 then streak + 1 else 1 end,
      last_active = d
    where id = u;
  end if;
end $$;

-- 5. Старт сессии квиза: уровни 1..3000, а также daily:<subject> и quick:<subject>
create or replace function public.quiz_start(p_key text) returns uuid
language plpgsql security definer set search_path=public as $$
declare u uuid := auth.uid(); t uuid;
begin
  if u is null then raise exception 'Нужно войти'; end if;
  if p_key !~ '^((practice|test):([1-9]|[1-9][0-9]{1,2}|[12][0-9]{3}|3000)\.[0-9]{1,3}|(daily|quick)(:(aqida|fiqh|usul_fiqh|qawaid_fiqh|hadith|mustalah))?)$' then
    raise exception 'Недопустимые данные';
  end if;
  delete from quiz_sessions where student_id = u and started_at < now() - interval '2 days';
  insert into quiz_sessions(student_id, key) values (u, p_key) returning id into t;
  return t;
end $$;

-- 6. Сдача упражнения или теста урока: раздел определяется автоматически по номеру уровня
create or replace function public.lesson_submit(
  p_token uuid, p_kind text, p_level int, p_lesson int, p_n int, p_ok int,
  p_pass_pct int default 85, p_final boolean default false
) returns jsonb language plpgsql security definer set search_path=public as $$
declare u uuid := auth.uid(); s quiz_sessions; sc int; r lesson_progress; was boolean;
        v_ref text := p_level||'.'||p_lesson; v_sub text := private.level_subject(p_level);
        today_xp int; got int := 0; secs numeric; pb int;
begin
  if u is null then raise exception 'Нужно войти'; end if;
  if p_kind not in ('practice','test') or p_level not between 1 and 3000 or p_lesson not between 1 and 400
     or p_n not between 1 and 60 or p_ok not between 0 and p_n or p_pass_pct not between 50 and 100 then
    raise exception 'Недопустимые данные'; end if;
  select * into s from quiz_sessions where id = p_token and student_id = u and key = p_kind||':'||v_ref and used_at is null for update;
  if not found then raise exception 'Сессия устарела. Начните заново'; end if;
  update quiz_sessions set used_at = now() where id = p_token;
  secs := extract(epoch from now() - s.started_at);
  if secs < p_n * 1.5 then raise exception 'Слишком быстро — ответы не засчитаны'; end if;
  sc := round(p_ok * 100.0 / p_n);
  select passed, practice_best into was, pb from lesson_progress where student_id = u and level = p_level and lesson = p_lesson;
  if p_kind = 'test' and not p_final and not coalesce(was, false) and coalesce(pb, 0) < 70 then
    raise exception 'Сначала пройдите упражнения этого урока на 70%%'; end if;
  insert into lesson_progress(student_id, level, lesson, best, passed, attempts, practiced, practice_best)
    values (u, p_level, p_lesson, case when p_kind='test' then sc else 0 end, p_kind='test' and sc >= p_pass_pct,
            case when p_kind='test' then 1 else 0 end, case when p_kind='practice' then p_ok else 0 end, case when p_kind='practice' then sc else 0 end)
  on conflict (student_id, level, lesson) do update set
    best = case when p_kind='test' then greatest(lesson_progress.best, sc) else lesson_progress.best end,
    passed = lesson_progress.passed or (p_kind='test' and sc >= p_pass_pct),
    attempts = lesson_progress.attempts + case when p_kind='test' then 1 else 0 end,
    practiced = lesson_progress.practiced + case when p_kind='practice' then p_ok else 0 end,
    practice_best = case when p_kind='practice' then greatest(lesson_progress.practice_best, sc) else lesson_progress.practice_best end,
    updated_at = now()
  returning * into r;
  if p_kind = 'practice' then
    select coalesce(sum(amount), 0) into today_xp from xp_log
      where student_id = u and subject = v_sub and day = private.local_today(u) and source = 'practice' and xp_log.ref = v_ref;
    got := least(p_ok, greatest(0, 30 - today_xp));
    perform private.grant_xp(u, 'practice', v_ref, got, v_sub);
  else
    if not exists (select 1 from xp_log where student_id = u and subject = v_sub and day = private.local_today(u) and source = 'test' and xp_log.ref = v_ref) then
      got := p_ok * 2; perform private.grant_xp(u, 'test', v_ref, got, v_sub);
    end if;
    if r.passed and not coalesce(was, false) then
      perform private.grant_xp(u, 'pass', v_ref, 50, v_sub); got := got + 50;
    end if;
  end if;
  return jsonb_build_object('progress', to_jsonb(r), 'score', sc, 'xp', got, 'first_pass', r.passed and not coalesce(was, false));
end $$;

-- 7. SRS-повторение с привязкой к разделу
create or replace function private.record_answers(u uuid, p_items jsonb, p_subject text default 'aqida') returns void
language plpgsql security definer set search_path=public as $$
declare d date := private.local_today(u); v_sub text := coalesce(p_subject, 'aqida');
        it jsonb; v_qid text; v_ok boolean; r question_progress; iv int;
begin
  if v_sub not in ('aqida','fiqh','usul_fiqh','qawaid_fiqh','hadith','mustalah') then v_sub := 'aqida'; end if;
  for it in select * from jsonb_array_elements(p_items) loop
    v_qid := it->>'id'; v_ok := coalesce((it->>'ok')::boolean, false);
    if v_qid is null or v_qid !~ '^[A-Za-z0-9_.]{3,40}$' then continue; end if;
    select * into r from question_progress where student_id = u and qid = v_qid for update;
    if not found then
      iv := case when v_ok then 3 else 1 end;
      insert into question_progress(student_id, qid, subject, stage, interval_days, due, lapses)
        values (u, v_qid, v_sub, case when iv<3 then 1 else 2 end, iv, d+iv, case when v_ok then 0 else 1 end);
    else
      if v_ok then
        if r.due > d then update question_progress set seen = seen + 1, subject = v_sub, updated_at = now() where student_id = u and qid = v_qid; continue; end if;
        iv := least(180, r.interval_days * 2);
        update question_progress set interval_days = iv, due = d + iv, seen = seen + 1, subject = v_sub, updated_at = now(),
          stage = case when iv<3 then 1 when iv<7 then 2 when iv<14 then 3 when iv<30 then 4 else 5 end
          where student_id = u and qid = v_qid;
      else
        iv := greatest(1, r.interval_days / 4);
        update question_progress set interval_days = iv, due = d + 1, lapses = lapses + 1, seen = seen + 1, subject = v_sub, updated_at = now(),
          stage = case when iv<3 then 1 when iv<7 then 2 when iv<14 then 3 when iv<30 then 4 else 5 end
          where student_id = u and qid = v_qid;
      end if;
    end if;
  end loop;
end $$;

drop function if exists public.record_answers(jsonb);
create or replace function public.record_answers(p_items jsonb, p_subject text default 'aqida') returns void
language plpgsql security definer set search_path=public as $$
declare u uuid := auth.uid();
begin
  if u is null then raise exception 'Нужно войти'; end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) > 80 then raise exception 'Недопустимые данные'; end if;
  perform private.record_answers(u, p_items, p_subject);
end $$;

-- 8. Дневная норма, повторение дня и быстрая тренировка — строго по разделу
drop function if exists public.set_daily_goal(int);
create or replace function public.set_daily_goal(p_goal int, p_subject text default 'aqida') returns void
language plpgsql security definer set search_path=public as $$
declare u uuid := auth.uid(); v_sub text := coalesce(p_subject, 'aqida');
begin
  if u is null then raise exception 'Нужно войти'; end if;
  if p_goal not in (10,15,20,30) or v_sub not in ('aqida','fiqh','usul_fiqh','qawaid_fiqh','hadith','mustalah') then raise exception 'Недопустимые данные'; end if;
  insert into subject_stats(student_id, subject, daily_goal) values (u, v_sub, p_goal)
    on conflict (student_id, subject) do update set daily_goal = p_goal;
  if v_sub = 'aqida' then update profiles set daily_goal = p_goal where id = u; end if;
end $$;

drop function if exists public.daily_submit(uuid, jsonb);
create or replace function public.daily_submit(p_token uuid, p_items jsonb, p_subject text default 'aqida') returns jsonb
language plpgsql security definer set search_path=public as $$
declare u uuid := auth.uid(); s quiz_sessions; n int; k int; d date; g int; got int := 0; first boolean := false;
        v_sub text := coalesce(p_subject, 'aqida');
begin
  if u is null then raise exception 'Нужно войти'; end if;
  if v_sub not in ('aqida','fiqh','usul_fiqh','qawaid_fiqh','hadith','mustalah') or jsonb_typeof(p_items) <> 'array' then raise exception 'Недопустимые данные'; end if;
  n := jsonb_array_length(p_items);
  if n not between 3 and 60 then raise exception 'Недопустимые данные'; end if;
  select * into s from quiz_sessions where id = p_token and student_id = u and key in ('daily', 'daily:'||v_sub) and used_at is null for update;
  if not found then raise exception 'Сессия устарела. Начните заново'; end if;
  update quiz_sessions set used_at = now() where id = p_token;
  if extract(epoch from now() - s.started_at) < n * 1.5 then raise exception 'Слишком быстро — ответы не засчитаны'; end if;
  select count(*) into k from jsonb_array_elements(p_items) e where coalesce((e->>'ok')::boolean, false);
  perform private.record_answers(u, p_items, v_sub);
  d := private.local_today(u);
  select coalesce((select daily_goal from subject_stats where student_id = u and subject = v_sub), 15) into g;
  if not exists (select 1 from daily_log where student_id = u and subject = v_sub and day = d) then
    insert into daily_log(student_id, subject, day, goal, n, ok) values (u, v_sub, d, g, n, k);
    first := true; got := 50;
    perform private.grant_xp(u, 'norm', v_sub||':'||d::text, 50, v_sub);
  end if;
  return jsonb_build_object('xp', got, 'first', first, 'n', n, 'ok', k);
end $$;

drop function if exists public.quick_submit(uuid, jsonb);
create or replace function public.quick_submit(p_token uuid, p_items jsonb, p_subject text default 'aqida') returns jsonb
language plpgsql security definer set search_path=public as $$
declare u uuid := auth.uid(); s quiz_sessions; n int; k int; d date; today_xp int; got int := 0;
        v_sub text := coalesce(p_subject, 'aqida');
begin
  if u is null then raise exception 'Нужно войти'; end if;
  if v_sub not in ('aqida','fiqh','usul_fiqh','qawaid_fiqh','hadith','mustalah') or jsonb_typeof(p_items) <> 'array' then raise exception 'Недопустимые данные'; end if;
  n := jsonb_array_length(p_items);
  if n not between 3 and 20 then raise exception 'Недопустимые данные'; end if;
  select * into s from quiz_sessions where id = p_token and student_id = u and key in ('quick', 'quick:'||v_sub) and used_at is null for update;
  if not found then raise exception 'Сессия устарела. Начните заново'; end if;
  update quiz_sessions set used_at = now() where id = p_token;
  if extract(epoch from now() - s.started_at) < n * 1.5 then raise exception 'Слишком быстро — ответы не засчитаны'; end if;
  select count(*) into k from jsonb_array_elements(p_items) e where coalesce((e->>'ok')::boolean, false);
  perform private.record_answers(u, p_items, v_sub);
  d := private.local_today(u);
  select coalesce(sum(amount), 0) into today_xp from xp_log where student_id = u and subject = v_sub and day = d and source = 'quick';
  got := least(k, greatest(0, 10 - today_xp));
  perform private.grant_xp(u, 'quick', v_sub||':'||d::text, got, v_sub);
  return jsonb_build_object('xp', got, 'n', n, 'ok', k);
end $$;

-- 9. Сдача ДЗ / экзамена: начисление XP строго в раздел задания (tasks.subject)
create or replace function public.task_submit(p_task uuid, p_n int, p_ok int) returns jsonb
language plpgsql security definer set search_path=public as $$
declare u uuid := auth.uid(); t tasks; a task_attempts; secs numeric; got int := 0;
begin
  if u is null then raise exception 'Нужно войти'; end if;
  select * into t from tasks where id = p_task;
  select * into a from task_attempts where task_id = p_task and student_id = u for update;
  if t.id is null or a.task_id is null then raise exception 'Задание не найдено'; end if;
  if a.finished_at is not null then raise exception 'Попытка уже использована'; end if;
  if p_n not between 0 and t.n or p_ok not between 0 and p_n then raise exception 'Недопустимые данные'; end if;
  secs := extract(epoch from now() - a.started_at);
  if p_n > 0 and secs < p_n * 1.5 then p_ok := 0; end if;
  if t.kind = 'exam' and secs > t.minutes * 60 + 60 then raise exception 'Время экзамена вышло'; end if;
  update task_attempts set finished_at = now(), n = t.n, ok = p_ok where task_id = p_task and student_id = u;
  if t.kind = 'hw' then
    got := p_ok * 3 + case when p_ok = t.n then 20 else 0 end;
    perform private.grant_xp(u, 'hw', p_task::text, got, coalesce(t.subject, private.level_subject(t.level)));
  end if;
  return jsonb_build_object('xp', got, 'ok', p_ok, 'n', t.n);
end $$;

-- 10. Рейтинг группы строго по выбранному разделу
drop function if exists public.group_board(text, uuid);
create or replace function public.group_board(p_period text, p_group uuid default null, p_subject text default 'aqida')
returns table(id uuid, full_name text, xp int, passed int) language plpgsql stable security definer set search_path=public as $$
declare u uuid := auth.uid(); g uuid := p_group; d date; d0 date; v_sub text := coalesce(p_subject, 'aqida');
begin
  if u is null then raise exception 'Нужно войти'; end if;
  if v_sub not in ('aqida','fiqh','usul_fiqh','qawaid_fiqh','hadith','mustalah') then v_sub := 'aqida'; end if;
  if g is null then select group_id into g from group_members where student_id = u; end if;
  if g is null then return; end if;
  if not (exists (select 1 from groups where groups.id = g and teacher_id = u) or exists (select 1 from group_members where group_id = g and student_id = u)) then
    raise exception 'Группа недоступна'; end if;
  d := private.local_today(u);
  d0 := case p_period when 'day' then d when 'week' then date_trunc('week', d)::date else null end;
  return query select p.id, p.full_name,
    (case when d0 is null
      then coalesce((select ss.xp from subject_stats ss where ss.student_id = p.id and ss.subject = v_sub), 0)
      else coalesce((select sum(l.amount) from xp_log l where l.student_id = p.id and l.subject = v_sub and l.day >= d0), 0)
    end)::int,
    (select count(*) from lesson_progress lp where lp.student_id = p.id and lp.passed and private.level_subject(lp.level) = v_sub)::int
  from group_members m join profiles p on p.id = m.student_id where m.group_id = g;
end $$;

-- Права доступа
revoke all on function public.quiz_start(text), public.lesson_submit(uuid,text,int,int,int,int,int,boolean),
  public.record_answers(jsonb,text), public.set_daily_goal(int,text), public.daily_submit(uuid,jsonb,text),
  public.quick_submit(uuid,jsonb,text), public.task_submit(uuid,int,int), public.group_board(text,uuid,text) from public, anon;
grant execute on function public.quiz_start(text), public.lesson_submit(uuid,text,int,int,int,int,int,boolean),
  public.record_answers(jsonb,text), public.set_daily_goal(int,text), public.daily_submit(uuid,jsonb,text),
  public.quick_submit(uuid,jsonb,text), public.task_submit(uuid,int,int), public.group_board(text,uuid,text) to authenticated;
