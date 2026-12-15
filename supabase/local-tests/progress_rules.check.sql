-- Testes de comportamento das regras de progresso de public.submit_sync_event
-- (migration 202612100001_fix_progress_rules.sql). Rode com
-- supabase/local-tests/run.sh, que cria um PostgreSQL descartável, aplica
-- um stub mínimo do schema auth e todas as migrations, e executa este
-- arquivo. Qualquer assert que falhe aborta com erro.

\set ON_ERROR_STOP 1

create function pg_temp.as_user(p_user uuid) returns void language sql as $$
  select set_config('request.jwt.claim.sub', p_user::text, false);
$$;

-- Envia um evento e devolve o total_xp confirmado.
create function pg_temp.ev(
  p_type text, p_payload jsonb, p_device uuid,
  p_event uuid default gen_random_uuid()
) returns bigint language sql as $$
  select r.total_xp
  from public.submit_sync_event(p_event, p_device, 'web', p_type, p_payload, date '2026-12-10', 'America/Sao_Paulo') r;
$$;

-- Registra n respostas para a atividade, as primeiras k corretas.
create function pg_temp.answers(p_activity text, p_n int, p_k int, p_device uuid) returns void language sql as $$
  select count(pg_temp.ev('answer.recorded', jsonb_build_object(
    'lesson_id', p_activity, 'question_id', p_activity || '-q' || i, 'is_correct', i <= p_k
  ), p_device))::int * 0
  from generate_series(1, p_n) i;
$$;

create function pg_temp.xp(p_user uuid) returns bigint language sql as $$
  select total_xp from public.user_stats where user_id = p_user;
$$;

create function pg_temp.status(p_user uuid, p_activity text) returns text language sql as $$
  select status from public.lesson_progress where user_id = p_user and activity_id = p_activity;
$$;

insert into auth.users(id) values
  ('00000000-0000-0000-0000-00000000000a'),
  ('00000000-0000-0000-0000-00000000000b'),
  ('00000000-0000-0000-0000-00000000000c');

-- authenticated mantém o execute; public não.
do $$ begin
  assert has_function_privilege('authenticated',
    'public.submit_sync_event(uuid, uuid, text, text, jsonb, date, text)', 'execute');
  assert not has_function_privilege('anon',
    'public.submit_sync_event(uuid, uuid, text, text, jsonb, date, text)', 'execute');
  assert (select prosecdef from pg_proc where proname = 'submit_sync_event');
end $$;

-- 1. Checkpoint com pass_accuracy.
do $$
declare
  u uuid := '00000000-0000-0000-0000-00000000000a';
  d uuid := '10000000-0000-0000-0000-000000000001';
  e uuid := gen_random_uuid();
begin
  perform pg_temp.as_user(u);

  -- 6/8 sem pass_accuracy: padrão 0.8, reprova; só XP por acerto.
  perform pg_temp.answers('cp-1', 8, 6, d);
  perform pg_temp.ev('checkpoint.completed', '{"activity_id":"cp-1","total":8,"correct":6}', d);
  assert pg_temp.status(u, 'cp-1') = 'failed', 'cp-1 deveria reprovar com 0.8';
  assert pg_temp.xp(u) = 30, format('xp %s <> 30', pg_temp.xp(u));

  -- 6/8 com 0.75: aprova; 30 + 50 de primeira conclusão.
  perform pg_temp.answers('cp-1', 8, 6, d);
  perform pg_temp.ev('checkpoint.completed', '{"activity_id":"cp-1","total":8,"correct":6,"pass_accuracy":0.75}', d, e);
  assert pg_temp.status(u, 'cp-1') = 'completed';
  assert pg_temp.xp(u) = 110, format('xp %s <> 110', pg_temp.xp(u));
  assert (select checkpoints_completed from public.user_stats where user_id = u) = 1;

  -- Reenvio do mesmo event_id: não aceito, sem XP.
  assert not (select r.accepted from public.submit_sync_event(e, d, 'web', 'checkpoint.completed',
    '{"activity_id":"cp-1","total":8,"correct":6,"pass_accuracy":0.75}', null, null) r);
  assert pg_temp.xp(u) = 110;

  -- Repetição aprovada: sem bônus, só 5 por acerto.
  perform pg_temp.answers('cp-1', 8, 8, d);
  perform pg_temp.ev('checkpoint.completed', '{"activity_id":"cp-1","total":8,"correct":8,"pass_accuracy":0.75}', d);
  assert pg_temp.xp(u) = 150, format('xp %s <> 150', pg_temp.xp(u));
  assert (select checkpoints_completed from public.user_stats where user_id = u) = 1;

  -- pass_accuracy abaixo de 0.75 é elevado a 0.75: 5/8 reprova.
  perform pg_temp.answers('cp-2', 8, 5, d);
  perform pg_temp.ev('checkpoint.completed', '{"activity_id":"cp-2","total":8,"correct":5,"pass_accuracy":0.1}', d);
  assert pg_temp.status(u, 'cp-2') = 'failed';
  -- pass_accuracy acima de 1 é reduzido a 1: 8/8 aprova.
  perform pg_temp.answers('cp-3', 8, 8, d);
  perform pg_temp.ev('checkpoint.completed', '{"activity_id":"cp-3","total":8,"correct":8,"pass_accuracy":3}', d);
  assert pg_temp.status(u, 'cp-3') = 'completed';
  -- pass_accuracy não numérico é ignorado (0.8): 6/8 reprova.
  perform pg_temp.answers('cp-4', 8, 6, d);
  perform pg_temp.ev('checkpoint.completed', '{"activity_id":"cp-4","total":8,"correct":6,"pass_accuracy":"0.75"}', d);
  assert pg_temp.status(u, 'cp-4') = 'failed';
end $$;

-- 2. Lições: bônus só na primeira conclusão; 4. limite pelas respostas.
do $$
declare
  u uuid := '00000000-0000-0000-0000-00000000000b';
  d uuid := '20000000-0000-0000-0000-000000000001';
  d2 uuid := '20000000-0000-0000-0000-000000000002';
begin
  perform pg_temp.as_user(u);

  -- Lição perfeita: 3*5 + 20 + 10.
  perform pg_temp.answers('l-1', 3, 3, d);
  perform pg_temp.ev('lesson.completed', '{"activity_id":"l-1","total":3,"correct":3}', d);
  assert pg_temp.xp(u) = 45, format('xp %s <> 45', pg_temp.xp(u));
  assert (select lessons_completed from public.user_stats where user_id = u) = 1;

  -- Repetição: só 5 por acerto.
  perform pg_temp.answers('l-1', 3, 2, d);
  perform pg_temp.ev('lesson.completed', '{"activity_id":"l-1","total":3,"correct":2}', d);
  assert pg_temp.xp(u) = 55, format('xp %s <> 55', pg_temp.xp(u));
  assert (select lessons_completed from public.user_stats where user_id = u) = 1;

  -- Conclusão sem novas respostas na sessão: acertos limitados a 0.
  perform pg_temp.ev('lesson.completed', '{"activity_id":"l-1","total":3,"correct":3}', d);
  assert pg_temp.xp(u) = 55, format('xp %s <> 55', pg_temp.xp(u));

  -- Afirma 5 acertos com só 2 gravados: conta 2 e não é perfeita.
  perform pg_temp.answers('l-2', 5, 2, d);
  perform pg_temp.ev('lesson.completed', '{"activity_id":"l-2","total":5,"correct":5}', d);
  assert pg_temp.xp(u) = 55 + 10 + 20, format('xp %s <> 85', pg_temp.xp(u));
  assert (select best_accuracy from public.lesson_progress where user_id = u and activity_id = 'l-2') = 0.4;

  -- Sessão retomada em outro aparelho: respostas do aparelho d contam
  -- para a conclusão enviada por d2.
  perform pg_temp.answers('l-3', 4, 4, d);
  perform pg_temp.ev('lesson.completed', '{"activity_id":"l-3","total":4,"correct":4}', d2);
  assert pg_temp.xp(u) = 85 + 20 + 30, format('xp %s <> 135', pg_temp.xp(u));

  -- Checkpoint 6/8 sem pass_accuracy reprova e não conta como concluído.
  perform pg_temp.answers('cp-b', 8, 6, d);
  perform pg_temp.ev('checkpoint.completed', '{"activity_id":"cp-b","total":8,"correct":6}', d);
  assert pg_temp.status(u, 'cp-b') = 'failed';
  assert (select checkpoints_completed from public.user_stats where user_id = u) = 0;
end $$;

-- 3. Importação legada: XP uma única vez, com teto de 100.000.
do $$
declare
  u uuid := '00000000-0000-0000-0000-00000000000c';
  d uuid := '30000000-0000-0000-0000-000000000001';
  e uuid := gen_random_uuid();
begin
  perform pg_temp.as_user(u);

  perform pg_temp.ev('legacy.imported', jsonb_build_object(
    'fingerprint', repeat('a', 64), 'legacy_xp', 250000,
    'completed_lesson_ids', jsonb_build_array('l-old', 'l-old'),
    'completed_checkpoint_ids', '[]'::jsonb, 'achievement_ids', '["first"]'::jsonb
  ), d, e);
  assert pg_temp.xp(u) = 100000, format('xp %s <> 100000', pg_temp.xp(u));
  assert pg_temp.status(u, 'l-old') = 'completed';

  -- Reenvio do mesmo evento: não aceito.
  assert not (select r.accepted from public.submit_sync_event(e, d, 'web', 'legacy.imported',
    jsonb_build_object('fingerprint', repeat('a', 64), 'legacy_xp', 250000), null, null) r);
  assert pg_temp.xp(u) = 100000;

  -- Outra impressão: aceita, une conclusões, mas sem XP.
  perform pg_temp.ev('legacy.imported', jsonb_build_object(
    'fingerprint', repeat('b', 64), 'legacy_xp', 5000,
    'completed_lesson_ids', '["l-other"]'::jsonb
  ), d);
  assert pg_temp.xp(u) = 100000, format('xp %s <> 100000', pg_temp.xp(u));
  assert pg_temp.status(u, 'l-other') = 'completed';
  assert (select count(*) from public.legacy_imports where user_id = u) = 2;

  -- Lição já concluída pela importação: sem bônus ao jogar.
  perform pg_temp.answers('l-old', 2, 2, d);
  perform pg_temp.ev('lesson.completed', '{"activity_id":"l-old","total":2,"correct":2}', d);
  assert pg_temp.xp(u) = 100010, format('xp %s <> 100010', pg_temp.xp(u));
end $$;

\echo 'progress_rules: todos os testes passaram'
