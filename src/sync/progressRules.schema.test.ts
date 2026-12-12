import { describe, expect, it } from "vitest";

import migration from "../../supabase/migrations/202612100001_fix_progress_rules.sql?raw";

// Testes de comportamento: supabase/local-tests/run.sh (PostgreSQL local).
describe("regras de progresso no servidor", () => {
  it("mantém assinatura, security definer e grants da RPC", () => {
    expect(migration).toMatch(/create or replace function public\.submit_sync_event\(\s*p_event_id uuid,\s*p_device_id uuid,\s*p_platform text,\s*p_event_type text,\s*p_payload jsonb,\s*p_local_date date default null,\s*p_timezone text default null\s*\)/);
    expect(migration).toContain("security definer\nset search_path = ''");
    expect(migration).toContain("v_user_id uuid := auth.uid()");
    expect(migration).toContain("on conflict (event_id) do nothing");
    expect(migration).toContain("revoke all on function public.submit_sync_event(uuid, uuid, text, text, jsonb, date, text) from public;");
    expect(migration).toContain("grant execute on function public.submit_sync_event(uuid, uuid, text, text, jsonb, date, text) to authenticated;");
  });

  it("aceita pass_accuracy limitado a [0.75, 1.0] com padrão 0.8", () => {
    expect(migration).toContain("v_pass_accuracy numeric := 0.8");
    expect(migration).toContain("least(1.0, greatest(0.75, (p_payload ->> 'pass_accuracy')::numeric))");
  });

  it("dá 5 XP por acerto e bônus só na primeira conclusão", () => {
    expect(migration).toContain("v_reward := v_correct * 5");
    expect(migration).not.toContain("v_total * 5");
    expect(migration).toContain("v_first_completion := v_passed and v_previous_status is distinct from 'completed'");
  });

  it("limita a importação legada a uma por usuário e a um teto de XP", () => {
    expect(migration).toContain("c_legacy_xp_cap constant bigint := 100000");
    expect(migration).toContain("if v_first_legacy then");
    expect(migration).not.toContain("10000000");
  });
});
