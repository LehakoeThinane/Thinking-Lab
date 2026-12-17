-- One attendance mark per learner and local school day. Corrections replace that day's mark.
create table public.attendance (
  learner_id uuid not null references public.learners on delete cascade,
  school_day date not null,
  mark text not null check (mark in ('present', 'absent', 'late')),
  recorded_by uuid not null references public.profiles,
  updated_at timestamptz not null default now(),
  primary key (learner_id, school_day)
);
create index attendance_updated on public.attendance(updated_at);
alter table public.attendance enable row level security;
create policy see on public.attendance for select using (public.can_see_learner(learner_id));
create function public.teaches(l uuid) returns boolean language sql stable security invoker set search_path = '' as $$
  select public.is_team(l) and exists (
    select 1 from public.memberships where user_id = auth.uid() and role = 'teacher')
$$;
create policy mark on public.attendance for insert with check (public.teaches(learner_id) and recorded_by = auth.uid());
create policy correct on public.attendance for update using (public.teaches(learner_id))
  with check (public.teaches(learner_id) and recorded_by = auth.uid());
grant select, insert, update(mark, recorded_by, updated_at) on public.attendance to authenticated;

-- Separate from medication history so a teacher cannot write to the family's health log.
create table health.behaviour (
  id uuid primary key,
  learner_id uuid not null references public.learners on delete cascade,
  recorded_by uuid not null references public.profiles,
  at timestamptz not null,
  preceding text not null check (length(preceding) <= 500),
  happened text not null check (length(trim(happened)) between 1 and 500),
  helped text not null check (length(helped) <= 500),
  received_at timestamptz not null default now()
);
create index behaviour_updated on health.behaviour(received_at);
create index behaviour_learner on health.behaviour(learner_id, at);
alter table health.behaviour enable row level security;
create policy see on health.behaviour for select using (public.can_see_health(learner_id));
create policy record on health.behaviour for insert with check (
  recorded_by = auth.uid() and (public.is_guardian(learner_id) or
  (public.teaches(learner_id) and public.can_see_health(learner_id))));
grant select, insert on health.behaviour to authenticated;

create function public.sync_push_attendance(r jsonb) returns void
language sql security invoker set search_path = '' as $$
  insert into public.attendance(learner_id, school_day, mark, recorded_by)
    values ((r->>'learnerId')::uuid, (r->>'day')::date, r->>'mark', auth.uid())
  on conflict (learner_id, school_day) do update
    set mark = excluded.mark, recorded_by = auth.uid(), updated_at = now()
$$;
create function public.sync_push_behaviour(r jsonb) returns void
language sql security invoker set search_path = '' as $$
  insert into health.behaviour(id, learner_id, recorded_by, at, preceding, happened, helped)
    values ((r->>'id')::uuid, (r->>'learnerId')::uuid, auth.uid(), (r->>'at')::timestamptz,
      r->>'before', r->>'happened', r->>'helped')
  on conflict (id) do nothing
$$;
create function public.sync_pull_daily(since timestamptz) returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'attendance', coalesce((select jsonb_agg(jsonb_build_object(
      'id', learner_id::text || ':' || to_char(school_day, 'YYYY-MM-DD'), 'learnerId', learner_id,
      'day', school_day, 'mark', mark, 'by', recorded_by)) from public.attendance where updated_at > since), '[]'),
    'behaviour', coalesce((select jsonb_agg(jsonb_build_object(
      'id', b.id, 'learnerId', b.learner_id, 'at', b.at, 'before', b.preceding, 'happened', b.happened,
      'helped', b.helped, 'by', coalesce((select p.name from public.profiles p where p.id = b.recorded_by), 'Team member')))
      from health.behaviour b where b.received_at > since), '[]'))
$$;
revoke all on function public.teaches(uuid), public.sync_push_attendance(jsonb), public.sync_push_behaviour(jsonb), public.sync_pull_daily(timestamptz) from public, anon;
grant execute on function public.teaches(uuid), public.sync_push_attendance(jsonb), public.sync_push_behaviour(jsonb), public.sync_pull_daily(timestamptz) to authenticated;
