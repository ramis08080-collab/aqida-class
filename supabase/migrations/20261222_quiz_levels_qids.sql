-- Уровни 5..200 в quiz_start и любые id вопросов книг 2–3 в повторении
create or replace function public.quiz_start(p_key text) returns uuid language plpgsql security definer set search_path=public as $$
declare u uuid := auth.uid(); t uuid;
begin
  if u is null then raise exception 'Нужно войти'; end if;
  if p_key !~ '^((practice|test):([1-9]|[1-9][0-9]|1[0-9][0-9]|200)\.[0-9]{1,3}|daily|quick)$' then raise exception 'Недопустимые данные'; end if;
  delete from quiz_sessions where student_id=u and started_at < now() - interval '2 days';
  insert into quiz_sessions(student_id, key) values (u, p_key) returning id into t;
  return t;
end $$;

create or replace function private.record_answers(u uuid, p_items jsonb) returns void
language plpgsql security definer set search_path=public as $$
declare d date := private.local_today(u); it jsonb; v_qid text; v_ok boolean; r question_progress; iv int;
begin
  for it in select * from jsonb_array_elements(p_items) loop
    v_qid := it->>'id'; v_ok := coalesce((it->>'ok')::boolean, false);
    if v_qid is null or v_qid !~ '^[A-Za-z0-9_.]{3,40}$' then continue; end if;
    select * into r from question_progress where student_id=u and qid=v_qid for update;
    if not found then
      iv := case when v_ok then 3 else 1 end;
      insert into question_progress(student_id,qid,stage,interval_days,due,lapses)
        values (u, v_qid, case when iv<3 then 1 else 2 end, iv, d+iv, case when v_ok then 0 else 1 end);
    else
      if v_ok then
        if r.due > d then update question_progress set seen=seen+1, updated_at=now() where student_id=u and qid=v_qid; continue; end if;
        iv := least(180, r.interval_days*2);
        update question_progress set interval_days=iv, due=d+iv, seen=seen+1, updated_at=now(),
          stage = case when iv<3 then 1 when iv<7 then 2 when iv<14 then 3 when iv<30 then 4 else 5 end
          where student_id=u and qid=v_qid;
      else
        iv := greatest(1, r.interval_days/4);
        update question_progress set interval_days=iv, due=d+1, lapses=lapses+1, seen=seen+1, updated_at=now(),
          stage = case when iv<3 then 1 when iv<7 then 2 when iv<14 then 3 when iv<30 then 4 else 5 end
          where student_id=u and qid=v_qid;
      end if;
    end if;
  end loop;
end $$;
