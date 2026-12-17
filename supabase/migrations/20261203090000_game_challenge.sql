-- Age stops deciding level and difficulty (docs/learning-domains.md, "Ages").
--
-- 1. learner_settings.game_challenge: how challenging the Thinking Lab games are. It is not a curriculum level and is
--    never set from age. Keys: "all" (every game) or a game ID (overrides "all"); values: "gentler" or "challenging".
--    Empty (every existing learner): the learner chooses at the start of each game. Same permissions as every other
--    setting: the family and the learner's team may change it (policies "change" and "change_update"), others may not.
-- 2. Changes merge key by key. A device sends only what it changed (levelChanges, gameChallengeChanges), so two adults
--    changing different subjects, or different games, on different devices both keep their change. A device that still
--    sends the whole levels map (older app versions) is handled exactly as before.
--
-- Safe to apply at any time: it adds one column with an empty default, changes no existing row, and keeps every other
-- setting's handling as it was. Nothing is deleted.

-- A map with each changed key set to its new value, and keys whose new value is the removal marker taken out.
create or replace function public.merge_changes(base jsonb, changes jsonb, removal text) returns jsonb
language sql immutable set search_path = '' as $$
  select coalesce(jsonb_object_agg(k, v), '{}'::jsonb)
  from jsonb_each(coalesce(base, '{}'::jsonb) || coalesce(changes, '{}'::jsonb)) e(k, v)
  where v <> to_jsonb(removal)
$$;

-- Level changes: each subject's new level (a number), or "main" to follow the main level again.
create or replace function public.valid_level_changes(v jsonb) returns boolean
language sql immutable set search_path = '' as $$
  select jsonb_typeof(v) = 'object' and not exists (
    select 1 from jsonb_each(v) e(k, x) where length(k) > 40 or not (jsonb_typeof(x) = 'number' or x = '"main"'::jsonb))
$$;

create or replace function public.valid_game_challenge(v jsonb, allow_unset boolean default false) returns boolean
language sql immutable set search_path = '' as $$
  select jsonb_typeof(v) = 'object' and not exists (
    select 1 from jsonb_each(v) e(k, x)
    where k not in ('all', 'light', 'rule', 'story', 'invent', 'literal', 'veld', 'describe', 'sure')
       or not (x in ('"gentler"'::jsonb, '"challenging"'::jsonb) or (allow_unset and x = '"unset"'::jsonb)))
$$;

alter table public.learner_settings add column game_challenge jsonb not null default '{}'::jsonb
  check (public.valid_game_challenge(game_challenge));

-- As in 20261113100000_learner_curriculum.sql, plus levelChanges and gameChallengeChanges. Runs as the signed-in person
-- (security invoker), so the existing row-level policies decide who may save.
create or replace function public.sync_push_learner_settings(r jsonb) returns void
language plpgsql security invoker set search_path = '' as $$
begin
  if r ? 'levelChanges' and not public.valid_level_changes(r -> 'levelChanges') then
    raise exception 'Level changes must be levels or "main"';
  end if;
  if r ? 'gameChallengeChanges' and not public.valid_game_challenge(r -> 'gameChallengeChanges', true) then
    raise exception 'Game challenge changes must be "gentler", "challenging" or "unset", for all games or one game';
  end if;
  insert into public.learner_settings as x (learner_id, adapt_auto, adapt_off, levels, decisions, log, plan, last_plan, avatar, prefs, maths_subject, curriculum, game_challenge, updated_by)
  values ((r ->> 'id')::uuid, coalesce((r ->> 'adaptAuto')::boolean, true), coalesce(r -> 'adaptOff', '{}'),
          case when r ? 'levelChanges' then public.merge_changes('{}', r -> 'levelChanges', 'main') else coalesce(r -> 'levels', '{}') end,
          coalesce(r -> 'decisions', '{}'), coalesce(r -> 'log', '[]'), nullif(r -> 'plan', 'null'::jsonb), nullif(r -> 'lastPlan', 'null'::jsonb),
          nullif(r -> 'avatar', 'null'::jsonb), nullif(r -> 'prefs', 'null'::jsonb), r ->> 'mathsSubject', r ->> 'curriculum',
          public.merge_changes('{}', r -> 'gameChallengeChanges', 'unset'), (select auth.uid()))
  on conflict (learner_id) do update set
    adapt_auto = case when r ? 'adaptAuto' then excluded.adapt_auto else x.adapt_auto end,
    adapt_off = case when r ? 'adaptOff' then excluded.adapt_off else x.adapt_off end,
    -- Subject by subject when the device sends what it changed; the whole map only from devices that cannot yet.
    levels = case when r ? 'levelChanges' then public.merge_changes(x.levels, r -> 'levelChanges', 'main')
                  when r ? 'levels' then excluded.levels else x.levels end,
    decisions = x.decisions || excluded.decisions,
    plan = case when r ? 'plan' then excluded.plan else x.plan end,
    last_plan = case when r ? 'lastPlan' then excluded.last_plan else x.last_plan end,
    avatar = case when r ? 'avatar' then coalesce(excluded.avatar, x.avatar) else x.avatar end,
    prefs = case when r ? 'prefs' then excluded.prefs else x.prefs end,
    maths_subject = case when r ? 'mathsSubject' then excluded.maths_subject else x.maths_subject end,
    curriculum = case when r ? 'curriculum' then excluded.curriculum else x.curriculum end,
    game_challenge = case when r ? 'gameChallengeChanges' then public.merge_changes(x.game_challenge, r -> 'gameChallengeChanges', 'unset') else x.game_challenge end,
    updated_by = excluded.updated_by,
    log = (select coalesce(jsonb_agg(distinct v order by v), '[]') from jsonb_array_elements(x.log || excluded.log) v);
end $$;

create or replace function public.sync_pull_learner_settings(since timestamptz) returns jsonb
language sql security invoker stable set search_path = '' as $$
  select jsonb_build_object('learner_settings', coalesce(jsonb_agg(jsonb_build_object('id', x.learner_id, 'adaptAuto', x.adapt_auto, 'adaptOff', x.adapt_off,
    'levels', x.levels, 'decisions', x.decisions, 'log', x.log, 'plan', x.plan, 'lastPlan', x.last_plan, 'avatar', x.avatar, 'prefs', x.prefs,
    'mathsSubject', x.maths_subject, 'curriculum', x.curriculum, 'gameChallenge', x.game_challenge)), '[]'))
  from public.learner_settings x where x.updated_at > since
$$;
