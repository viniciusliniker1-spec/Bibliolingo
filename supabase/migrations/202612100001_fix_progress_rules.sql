-- Corrige as regras de progresso da RPC public.submit_sync_event.
--
-- Esta migration redefine a função a partir da última definição
-- (202610160001_auth_sync.sql; as migrations seguintes não a alteram).
-- Assinatura, SECURITY DEFINER, search_path e grants permanecem idênticos.
--
-- Mudanças:
-- 1. checkpoint.completed aceita "pass_accuracy" opcional (número JSON),
--    limitado a [0.75, 1.0]; ausente ou inválido => 0.8. Aprovação:
--    correct >= pass_accuracy * total (comparação exata, sem arredondar
--    a precisão para numeric(6,5)), o mesmo resultado de
--    correct / total >= passAccuracy no cliente.
-- 2. XP de conclusão = 5 por resposta CORRETA. O bônus (lição 20,
--    lição perfeita +10, checkpoint 50) só é concedido na primeira vez em
--    que a atividade passa a "completed" para o usuário; repetições rendem
--    apenas o XP por acerto. Os contadores lessons_completed e
--    checkpoints_completed seguem a mesma regra de "primeira conclusão".
-- 3. legacy.imported concede XP no máximo uma vez por usuário (qualquer
--    impressão) e no máximo 100.000 XP. Importações posteriores são aceitas
--    (para não travar a fila do cliente), registram a impressão e unem
--    lições/checkpoints/conquistas, mas não concedem XP.
-- 4. "correct" informado na conclusão é limitado ao número de
--    answer.recorded corretos da mesma atividade gravados na sessão
--    (desde a conclusão anterior dessa atividade pelo mesmo dispositivo).
--
-- As regras 2–4 serializam os eventos de conclusão/importação de um mesmo
-- usuário com um lock na linha de user_stats, para que dois dispositivos
-- não recebam o bônus de primeira conclusão (ou o XP legado) em paralelo.

begin;

-- Apoio à verificação da regra 4: respostas por atividade e conclusões
-- anteriores da mesma atividade por dispositivo.
create index if not exists answer_history_user_lesson
  on public.answer_history(user_id, lesson_id);

create index if not exists sync_events_user_device_completion
  on public.sync_events(user_id, device_id, (left(payload ->> 'activity_id', 160)), sequence)
  where event_type in ('lesson.completed', 'checkpoint.completed');

create or replace function public.submit_sync_event(
  p_event_id uuid,
  p_device_id uuid,
  p_platform text,
  p_event_type text,
  p_payload jsonb,
  p_local_date date default null,
  p_timezone text default null
)
returns table (
  server_sequence bigint,
  accepted boolean,
  total_xp bigint
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_sequence bigint;
  v_total integer;
  v_correct integer;
  v_recorded_correct integer;
  v_session_floor bigint;
  v_checkpoint boolean;
  v_pass_accuracy numeric := 0.8;
  v_passed boolean;
  v_perfect boolean;
  v_previous_status text;
  v_first_completion boolean;
  v_reward integer := 0;
  v_activity_id text;
  v_accuracy numeric(6,5);
  v_fingerprint text;
  v_legacy_xp bigint;
  v_first_legacy boolean;
  -- Teto de XP de uma importação legada. O conteúdo atual (dez/2026) vale,
  -- concluído uma única vez com 100% de acertos pelas regras novas, cerca
  -- de 68.000 XP: jornada principal 61.355 (1.067 lições/2.140 exercícios
  -- e 266 checkpoints/1.069 exercícios), grego 1.840, aprofundamento 270
  -- e formação até 4.600. 100.000 (~1,5x) cobre um usuário legítimo que
  -- terminou tudo no aparelho e ainda acumulou repetições e revisões pelas
  -- regras antigas, e limita o que um cliente adulterado consegue obter
  -- na única importação permitida.
  c_legacy_xp_cap constant bigint := 100000;
begin
  if v_user_id is null then
    raise exception 'authentication-required' using errcode = '28000';
  end if;
  if p_platform not in ('web', 'android', 'ios') then
    raise exception 'invalid-platform';
  end if;
  if p_event_type not in (
    'answer.recorded',
    'lesson.completed',
    'checkpoint.completed',
    'achievement.unlocked',
    'profile.updated',
    'active_session.updated',
    'legacy.imported'
  ) then
    raise exception 'invalid-event-type';
  end if;
  if octet_length(coalesce(p_payload, '{}'::jsonb)::text) > 32768 then
    raise exception 'payload-too-large';
  end if;
  if p_timezone is not null and char_length(p_timezone) > 80 then
    raise exception 'invalid-timezone';
  end if;

  insert into public.devices(user_id, device_id, platform, last_seen_at)
  values (v_user_id, p_device_id, p_platform, now())
  on conflict (user_id, device_id) do update set
    platform = excluded.platform,
    last_seen_at = now();

  insert into public.sync_events(
    event_id, user_id, device_id, event_type, payload, local_date, timezone
  )
  values (
    p_event_id, v_user_id, p_device_id, p_event_type, p_payload,
    p_local_date, nullif(p_timezone, '')
  )
  on conflict (event_id) do nothing
  returning sequence into v_sequence;

  if v_sequence is null then
    select sequence into v_sequence
    from public.sync_events
    where event_id = p_event_id and user_id = v_user_id;

    if v_sequence is null then
      raise exception 'event-id-owned-by-another-user';
    end if;

    return query
      select v_sequence, false, coalesce(s.total_xp, 0)
      from public.user_stats s
      where s.user_id = v_user_id;
    return;
  end if;

  if p_event_type = 'answer.recorded' then
    if coalesce(p_payload ->> 'lesson_id', '') = ''
      or coalesce(p_payload ->> 'question_id', '') = ''
      or jsonb_typeof(p_payload -> 'is_correct') <> 'boolean' then
      raise exception 'invalid-answer-event';
    end if;

    insert into public.answer_history(
      event_id, user_id, lesson_id, question_id, selected_answer, is_correct, answered_at
    )
    values (
      p_event_id,
      v_user_id,
      left(p_payload ->> 'lesson_id', 160),
      left(p_payload ->> 'question_id', 160),
      nullif(left(coalesce(p_payload ->> 'selected_answer', ''), 1000), ''),
      (p_payload ->> 'is_correct')::boolean,
      coalesce((p_payload ->> 'answered_at')::timestamptz, now())
    );

  elsif p_event_type in ('lesson.completed', 'checkpoint.completed') then
    v_activity_id := left(coalesce(p_payload ->> 'activity_id', ''), 160);
    v_total := coalesce((p_payload ->> 'total')::integer, 0);
    v_correct := coalesce((p_payload ->> 'correct')::integer, -1);
    v_checkpoint := p_event_type = 'checkpoint.completed';

    if v_activity_id = '' or v_total < 1 or v_total > 100
      or v_correct < 0 or v_correct > v_total then
      raise exception 'invalid-completion-event';
    end if;

    -- Serializa conclusões/importações do mesmo usuário (ver cabeçalho).
    insert into public.user_stats(user_id)
    values (v_user_id)
    on conflict (user_id) do nothing;
    perform 1 from public.user_stats s where s.user_id = v_user_id for update;

    -- Regra 4: os acertos informados não podem exceder os answer.recorded
    -- corretos desta atividade gravados nesta sessão. A sessão começa depois
    -- da conclusão anterior da mesma atividade pelo mesmo dispositivo; a
    -- fila de cada dispositivo é FIFO, então as respostas de uma sessão
    -- sempre chegam antes da conclusão dela. Respostas de outros
    -- dispositivos contam (sessão retomada em outro aparelho). Em caso de
    -- divergência o valor é limitado, não rejeitado, para não travar a fila.
    select max(e.sequence) into v_session_floor
    from public.sync_events e
    where e.user_id = v_user_id
      and e.device_id = p_device_id
      and e.event_type in ('lesson.completed', 'checkpoint.completed')
      and left(e.payload ->> 'activity_id', 160) = v_activity_id
      and e.sequence < v_sequence;

    select count(*)::integer into v_recorded_correct
    from public.answer_history a
    join public.sync_events e on e.event_id = a.event_id
    where a.user_id = v_user_id
      and a.lesson_id = v_activity_id
      and a.is_correct
      and e.sequence < v_sequence
      and e.sequence > coalesce(v_session_floor, 0);

    v_correct := least(v_correct, v_recorded_correct);

    -- Regra 1: precisão de aprovação do checkpoint enviada pelo cliente.
    if v_checkpoint and jsonb_typeof(p_payload -> 'pass_accuracy') = 'number' then
      v_pass_accuracy := least(1.0, greatest(0.75, (p_payload ->> 'pass_accuracy')::numeric));
    end if;

    v_accuracy := v_correct::numeric / v_total::numeric;
    v_passed := not v_checkpoint or v_correct::numeric >= v_pass_accuracy * v_total;
    v_perfect := v_correct = v_total;

    -- Regra 2: bônus só na primeira vez que a atividade chega a "completed".
    select lp.status into v_previous_status
    from public.lesson_progress lp
    where lp.user_id = v_user_id and lp.activity_id = v_activity_id;

    v_first_completion := v_passed and v_previous_status is distinct from 'completed';

    v_reward := v_correct * 5
      + case when v_first_completion and v_checkpoint then 50
             when v_first_completion then 20 + case when v_perfect then 10 else 0 end
             else 0 end;

    insert into public.lesson_progress(
      user_id, activity_id, activity_type, status, best_accuracy,
      attempts, completed_at, updated_at, last_event_id
    )
    values (
      v_user_id,
      v_activity_id,
      case when v_checkpoint then 'checkpoint' else 'lesson' end,
      case when v_passed then 'completed' else 'failed' end,
      v_accuracy,
      1,
      case when v_passed then now() else null end,
      now(),
      p_event_id
    )
    on conflict (user_id, activity_id) do update set
      status = case
        when public.lesson_progress.status = 'completed' then 'completed'
        else excluded.status
      end,
      best_accuracy = greatest(public.lesson_progress.best_accuracy, excluded.best_accuracy),
      attempts = public.lesson_progress.attempts + 1,
      completed_at = coalesce(public.lesson_progress.completed_at, excluded.completed_at),
      updated_at = now(),
      last_event_id = excluded.last_event_id;

    update public.user_stats set
      total_xp = public.user_stats.total_xp + v_reward,
      lessons_completed = public.user_stats.lessons_completed
        + case when v_first_completion and not v_checkpoint then 1 else 0 end,
      checkpoints_completed = public.user_stats.checkpoints_completed
        + case when v_first_completion and v_checkpoint then 1 else 0 end,
      updated_at = now()
    where public.user_stats.user_id = v_user_id;

    delete from public.active_progress
    where user_id = v_user_id and activity_id = v_activity_id;

    if p_local_date is not null then
      insert into public.study_days(user_id, study_date, timezone)
      values (v_user_id, p_local_date, coalesce(nullif(p_timezone, ''), 'UTC'))
      on conflict (user_id, study_date) do nothing;
      perform public.recompute_streak(v_user_id);
    end if;

  elsif p_event_type = 'achievement.unlocked' then
    if coalesce(p_payload ->> 'achievement_id', '') = '' then
      raise exception 'invalid-achievement-event';
    end if;
    insert into public.user_achievements(user_id, achievement_id, event_id)
    values (v_user_id, left(p_payload ->> 'achievement_id', 160), p_event_id)
    on conflict (user_id, achievement_id) do nothing;

  elsif p_event_type = 'profile.updated' then
    update public.profiles set
      display_name = case
        when p_payload ? 'display_name'
          then nullif(left(trim(p_payload ->> 'display_name'), 80), '')
        else display_name
      end,
      avatar_url = case
        when p_payload ? 'avatar_url'
          then nullif(left(trim(p_payload ->> 'avatar_url'), 2048), '')
        else avatar_url
      end,
      timezone = case
        when p_payload ? 'timezone'
          then left(trim(p_payload ->> 'timezone'), 80)
        else timezone
      end,
      profile_version = profile_version + 1,
      updated_at = now()
    where user_id = v_user_id;

  elsif p_event_type = 'active_session.updated' then
    if coalesce(p_payload ->> 'activity_id', '') = ''
      or coalesce((p_payload ->> 'step_index')::integer, -1) < 0 then
      raise exception 'invalid-active-session-event';
    end if;
    insert into public.active_progress(
      user_id, device_id, activity_id, step_index, started_at,
      answers, updated_at, event_id
    )
    values (
      v_user_id,
      p_device_id,
      left(p_payload ->> 'activity_id', 160),
      (p_payload ->> 'step_index')::integer,
      coalesce((p_payload ->> 'started_at')::timestamptz, now()),
      coalesce(p_payload -> 'answers', '{}'::jsonb),
      now(),
      p_event_id
    )
    on conflict (user_id, device_id) do update set
      activity_id = excluded.activity_id,
      step_index = case
        when public.active_progress.activity_id = excluded.activity_id
          then greatest(public.active_progress.step_index, excluded.step_index)
        else excluded.step_index
      end,
      started_at = excluded.started_at,
      answers = excluded.answers,
      updated_at = now(),
      event_id = excluded.event_id;

  elsif p_event_type = 'legacy.imported' then
    v_fingerprint := lower(coalesce(p_payload ->> 'fingerprint', ''));
    v_legacy_xp := coalesce((p_payload ->> 'legacy_xp')::bigint, -1);
    if v_fingerprint !~ '^[a-f0-9]{32,128}$' or v_legacy_xp < 0 then
      raise exception 'invalid-legacy-import';
    end if;

    if jsonb_typeof(coalesce(p_payload -> 'completed_lesson_ids', '[]'::jsonb)) <> 'array'
      or jsonb_typeof(coalesce(p_payload -> 'completed_checkpoint_ids', '[]'::jsonb)) <> 'array'
      or jsonb_typeof(coalesce(p_payload -> 'achievement_ids', '[]'::jsonb)) <> 'array'
      or jsonb_array_length(coalesce(p_payload -> 'completed_lesson_ids', '[]'::jsonb)) > 5000
      or jsonb_array_length(coalesce(p_payload -> 'completed_checkpoint_ids', '[]'::jsonb)) > 1000
      or jsonb_array_length(coalesce(p_payload -> 'achievement_ids', '[]'::jsonb)) > 1000 then
      raise exception 'invalid-legacy-collections';
    end if;

    -- Serializa conclusões/importações do mesmo usuário (ver cabeçalho).
    insert into public.user_stats(user_id)
    values (v_user_id)
    on conflict (user_id) do nothing;
    perform 1 from public.user_stats s where s.user_id = v_user_id for update;

    -- Regra 3: só a primeira importação do usuário (qualquer impressão)
    -- concede XP, limitado a c_legacy_xp_cap.
    v_first_legacy := not exists (
      select 1 from public.legacy_imports li where li.user_id = v_user_id
    );

    insert into public.legacy_imports(user_id, fingerprint, event_id)
    values (v_user_id, v_fingerprint, p_event_id)
    on conflict (user_id, fingerprint) do nothing;

    if v_first_legacy then
      update public.user_stats set
        total_xp = public.user_stats.total_xp + least(v_legacy_xp, c_legacy_xp_cap),
        updated_at = now()
      where public.user_stats.user_id = v_user_id;
    end if;

    -- União de conclusões e conquistas: idempotente e sem XP, por isso
    -- também aplicada em importações posteriores (outro aparelho).
    insert into public.lesson_progress(
      user_id, activity_id, activity_type, status, best_accuracy,
      attempts, completed_at, updated_at, last_event_id
    )
    select distinct v_user_id, left(value, 160), 'lesson', 'completed', 1, 1, now(), now(), p_event_id
    from jsonb_array_elements_text(coalesce(p_payload -> 'completed_lesson_ids', '[]'::jsonb))
    where value <> ''
    on conflict (user_id, activity_id) do update set
      status = 'completed',
      completed_at = coalesce(public.lesson_progress.completed_at, excluded.completed_at),
      updated_at = now();

    insert into public.lesson_progress(
      user_id, activity_id, activity_type, status, best_accuracy,
      attempts, completed_at, updated_at, last_event_id
    )
    select distinct v_user_id, left(value, 160), 'checkpoint', 'completed', 1, 1, now(), now(), p_event_id
    from jsonb_array_elements_text(coalesce(p_payload -> 'completed_checkpoint_ids', '[]'::jsonb))
    where value <> ''
    on conflict (user_id, activity_id) do update set
      status = 'completed',
      completed_at = coalesce(public.lesson_progress.completed_at, excluded.completed_at),
      updated_at = now();

    insert into public.user_achievements(user_id, achievement_id, event_id)
    select distinct v_user_id, left(value, 160), p_event_id
    from jsonb_array_elements_text(coalesce(p_payload -> 'achievement_ids', '[]'::jsonb))
    where value <> ''
    on conflict (user_id, achievement_id) do nothing;
  end if;

  return query
    select v_sequence, true, coalesce(s.total_xp, 0)
    from public.user_stats s
    where s.user_id = v_user_id;
end;
$$;

revoke all on function public.submit_sync_event(uuid, uuid, text, text, jsonb, date, text) from public;
grant execute on function public.submit_sync_event(uuid, uuid, text, text, jsonb, date, text) to authenticated;

commit;
