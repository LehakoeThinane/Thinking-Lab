-- Consent, assent and safety (Platform PRD v1.2, section 5: CR-1 to CR-7).
--
-- CR-1  Every learner is registered with a recorded consent: who gave it, their relationship to the child, what for,
--       and which wording they agreed to. It can be withdrawn; withdrawing stops new records and ends team sharing.
-- CR-2  The learner's own assent (yes or no) in their age band's format, kept beside the guardian's consent.
-- CR-4  Everything here goes with the learner when a guardian deletes the profile (on delete cascade).
-- CR-5  Withdrawal never blocks "I feel unsafe": safeguarding concerns are not gated.
-- CR-6  A school or organisation adds learners only once it has named a safeguarding lead. Families who sign up
--       directly (their own "families" organisation) are exempt: concerns go to their team's leads.
-- CR-7  Every view of health data on a device is sent through sync and written to the audit log.
--
-- The consent and assent wording is still being written; the app records which version of it was shown
-- (apps/app/src/modules/privacy/wording.ts), so records made with placeholder wording can be found and re-confirmed.

-- ---------- CR-1: consent records ----------
create table public.consent_records (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references public.learners on delete cascade,
  given_by uuid references public.profiles on delete set null,
  relationship text not null check (relationship in ('parent', 'legal guardian', 'foster parent', 'court-appointed caregiver', 'not recorded')),
  purposes text[] not null check (cardinality(purposes) between 1 and 10),
  wording text not null check (length(wording) between 1 and 60), -- the version of the consent wording shown
  given_at timestamptz not null default now(),
  withdrawn_at timestamptz,
  withdrawn_by uuid references public.profiles on delete set null,
  withdrawal_reason text not null default '' check (length(withdrawal_reason) <= 500),
  updated_at timestamptz not null default now()
);
create index consent_records_learner on public.consent_records (learner_id, given_at);
create index consent_records_updated on public.consent_records (updated_at);
alter table public.consent_records enable row level security;
-- The family and the team can see whether consent is in place. Only the functions below change it.
create policy see on public.consent_records for select using (public.can_see_learner(learner_id));
grant select on public.consent_records to authenticated;
create trigger audit after insert or update or delete on public.consent_records for each row execute function public.audit();
create trigger touch before update on public.consent_records for each row execute function public.touch();

-- Learners registered before this change: their guardian ticked the earlier agreement box. Kept as a record the
-- family is asked to re-confirm with the current wording.
insert into public.consent_records (learner_id, given_by, relationship, purposes, wording, given_at)
select c.learner_id, g.user_id, 'not recorded', array['learning records'], 'before-2026-12-17', l.created_at
from public.learner_consent c join public.learners l on l.id = c.learner_id
left join lateral (select user_id from public.learner_guardians where learner_id = c.learner_id order by created_at limit 1) g on true
where c.guardian;

alter table public.learner_consent add column withdrawn_at timestamptz;

/** No consent in place: the learner's consent was withdrawn (or never given). */
create function public.consent_withdrawn(l uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select not exists (select 1 from public.learner_consent c where c.learner_id = l and c.guardian and c.withdrawn_at is null)
$$;

create function public.check_consent(p jsonb) returns void
language plpgsql immutable set search_path = '' as $$
begin
  if p is null or coalesce(p ->> 'relationship', '') not in ('parent', 'legal guardian', 'foster parent', 'court-appointed caregiver') then
    raise exception 'Consent must come from the child''s parent or legal guardian (POPIA section 35)';
  end if;
  if coalesce(p ->> 'wording', '') = '' or jsonb_typeof(p -> 'purposes') <> 'array' or jsonb_array_length(p -> 'purposes') = 0 then
    raise exception 'Consent needs the wording version and what it is for';
  end if;
end $$;

-- register_learner now needs the consent, and (CR-6) a safeguarding lead in any organisation that isn't a family's own.
drop function public.register_learner(text, text, text, text, uuid);
create function public.register_learner(p_nickname text, p_cohort text, p_curriculum text, p_level text, p_consent jsonb, p_org uuid default null)
returns uuid language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid(); org uuid := p_org; lid uuid;
begin
  if me is null then raise exception 'Sign in first'; end if;
  perform public.check_consent(p_consent);
  if org is null then -- families who sign up directly belong to their own "Families" organisation
    select m.org_id into org from public.memberships m where m.user_id = me and m.role = 'guardian' limit 1;
    if org is null then
      insert into public.organisations (name) values ('Families') returning id into org;
      insert into public.memberships (user_id, org_id, role) values (me, org, 'guardian');
    end if;
  elsif not exists (select 1 from public.memberships m where m.user_id = me and m.org_id = org) then
    raise exception 'Not a member of that organisation';
  end if;
  if (select o.kind from public.organisations o where o.id = org) <> 'families'
     and not exists (select 1 from safeguarding.leads s where s.org_id = org) then
    raise exception 'This organisation needs a safeguarding lead before learners can join. An admin can name one under Admin.';
  end if;
  insert into public.learners (org_id, nickname, cohort, curriculum, level, created_by) values (org, p_nickname, p_cohort, p_curriculum, p_level, me) returning id into lid;
  insert into public.learner_guardians (learner_id, user_id) values (lid, me);
  insert into public.learner_consent (learner_id, guardian, updated_by) values (lid, true, me);
  insert into public.consent_records (learner_id, given_by, relationship, purposes, wording)
  values (lid, me, p_consent ->> 'relationship', array(select jsonb_array_elements_text(p_consent -> 'purposes')), p_consent ->> 'wording');
  return lid;
end $$;

-- A guardian withdraws consent. New records stop (see stop_without_consent), the team loses access, and sharing,
-- support-needs and health consent are switched off. The data stays until the family deletes it (CR-4), so they
-- can change their mind or download a report first.
create function public.withdraw_consent(p_learner uuid, p_reason text default '') returns void
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if not public.is_guardian(p_learner) then raise exception 'Only the child''s parent or guardian can withdraw consent'; end if;
  update public.consent_records set withdrawn_at = now(), withdrawn_by = me, withdrawal_reason = left(coalesce(p_reason, ''), 500)
  where learner_id = p_learner and withdrawn_at is null;
  update public.learner_consent set support = false, share = false, health = false, withdrawn_at = now(), updated_by = me where learner_id = p_learner;
  delete from public.learner_team where learner_id = p_learner;
end $$;

-- A guardian gives consent again, or re-confirms it with the current wording.
create function public.give_consent(p_learner uuid, p_consent jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare me uuid := auth.uid();
begin
  if not public.is_guardian(p_learner) then raise exception 'Only the child''s parent or guardian can give consent'; end if;
  perform public.check_consent(p_consent);
  update public.consent_records set withdrawn_at = now(), withdrawn_by = me, withdrawal_reason = 'replaced by a newer consent'
  where learner_id = p_learner and withdrawn_at is null;
  insert into public.consent_records (learner_id, given_by, relationship, purposes, wording)
  values (p_learner, me, p_consent ->> 'relationship', array(select jsonb_array_elements_text(p_consent -> 'purposes')), p_consent ->> 'wording');
  update public.learner_consent set guardian = true, withdrawn_at = null, updated_by = me where learner_id = p_learner;
end $$;

-- Without consent, new records about the learner are dropped quietly (so devices' outboxes still clear). Safeguarding
-- concerns are never dropped: they live in their own schema and have no such trigger (CR-5).
create function public.stop_without_consent() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  if public.consent_withdrawn(new.learner_id) then
    insert into public.audit_log (actor, action, table_name, row_id, learner_id)
    values (auth.uid(), 'dropped: no consent', tg_table_schema || '.' || tg_table_name, null, new.learner_id);
    return null;
  end if;
  return new;
end $$;
do $$
declare t text;
begin
  foreach t in array array['public.attempts', 'public.messages', 'public.goals', 'public.goal_observations', 'public.notes',
                           'public.attendance', 'health.medications', 'health.doses', 'health.log', 'health.behaviour'] loop
    execute format('create trigger stop_without_consent before insert on %s for each row execute function public.stop_without_consent()', t);
  end loop;
end $$;

-- The device learns about consent records through sync.
create function public.sync_pull_consent_records(since timestamptz) returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object('consent_records', coalesce((select jsonb_agg(jsonb_build_object(
    'id', c.id, 'learnerId', c.learner_id, 'givenBy', coalesce((select p.name from public.profiles p where p.id = c.given_by), ''),
    'relationship', c.relationship, 'purposes', to_jsonb(c.purposes), 'wording', c.wording, 'givenAt', c.given_at,
    'withdrawnAt', c.withdrawn_at, 'withdrawalReason', c.withdrawal_reason))
    from public.consent_records c where c.updated_at > since), '[]'))
$$;

-- ---------- CR-2: learner assent ----------
create table public.learner_assent (
  id uuid primary key, -- made on the device, so an answer sent twice is saved once
  learner_id uuid not null references public.learners on delete cascade,
  answer text not null check (answer in ('yes', 'no')),
  format text not null check (format in ('picture', 'words')),
  wording text not null check (length(wording) between 1 and 60),
  at timestamptz not null,
  recorded_by uuid not null references public.profiles, -- the adult whose device synced it
  received_at timestamptz not null default now()
);
create index learner_assent_learner on public.learner_assent (learner_id, at);
create index learner_assent_received on public.learner_assent (received_at);
alter table public.learner_assent enable row level security;
create policy see on public.learner_assent for select using (public.can_see_learner(learner_id));
create policy record on public.learner_assent for insert with check (public.can_see_learner(learner_id) and recorded_by = auth.uid());
grant select, insert on public.learner_assent to authenticated;
create trigger audit after insert on public.learner_assent for each row execute function public.audit();

create function public.sync_push_assent(r jsonb) returns void
language sql security invoker set search_path = '' as $$
  insert into public.learner_assent (id, learner_id, answer, format, wording, at, recorded_by)
  values ((r ->> 'id')::uuid, (r ->> 'learnerId')::uuid, r ->> 'answer', r ->> 'format', r ->> 'wording', (r ->> 'at')::timestamptz, auth.uid())
  on conflict (id) do nothing
$$;
create function public.sync_pull_assent(since timestamptz) returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object('assent', coalesce((select jsonb_agg(jsonb_build_object(
    'id', a.id, 'learnerId', a.learner_id, 'answer', a.answer, 'format', a.format, 'wording', a.wording, 'at', a.at))
    from public.learner_assent a where a.received_at > since), '[]'))
$$;

-- ---------- CR-5: "I feel unsafe" from every learner screen ----------
alter table safeguarding.concerns drop constraint concerns_raised_from_check;
alter table safeguarding.concerns add constraint concerns_raised_from_check check (raised_from in
  ('home', 'lesson', 'talk board', 'tell us', 'help', 'learn', 'thinking lab', 'game', 'explore', 'my way', 'character', 'check-in', 'break', 'assent', 'paused'));

-- ---------- CR-7: views of health data ----------
-- The device records each time someone opens a learner's health records; sync writes it to the audit log.
create function public.sync_push_health_views(r jsonb) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.can_see_health((r ->> 'learnerId')::uuid) then raise exception 'Not allowed'; end if;
  insert into public.audit_log (at, actor, action, table_name, row_id, learner_id)
  values ((r ->> 'at')::timestamptz, auth.uid(), 'view', left(coalesce(r ->> 'what', 'health'), 60), r ->> 'id', (r ->> 'learnerId')::uuid);
end $$;

revoke all on function public.consent_withdrawn(uuid), public.check_consent(jsonb), public.stop_without_consent() from public, anon, authenticated;
revoke all on function public.register_learner(text, text, text, text, jsonb, uuid), public.withdraw_consent(uuid, text), public.give_consent(uuid, jsonb),
  public.sync_pull_consent_records(timestamptz), public.sync_push_assent(jsonb), public.sync_pull_assent(timestamptz), public.sync_push_health_views(jsonb) from public, anon;
grant execute on function public.register_learner(text, text, text, text, jsonb, uuid), public.withdraw_consent(uuid, text), public.give_consent(uuid, jsonb),
  public.sync_pull_consent_records(timestamptz), public.sync_push_assent(jsonb), public.sync_pull_assent(timestamptz), public.sync_push_health_views(jsonb) to authenticated;
