-- Fantasias da Lumi: catálogo no servidor, preços por faixa e skin equipada reconhecida no ranking.
-- Roda com as migrations reais num banco descartável, numa transação que termina em rollback.
begin;

insert into auth.users(id, raw_user_meta_data) values
 ('30000000-0000-4000-8000-00000000000b', '{"display_name":"Fantasia Tester"}');

do $$
declare v_count integer;
begin
  select count(*) into v_count from public.lumi_items
   where category = 'skin' and active and id in (
     'lumi_angel','lumi_egyptian','lumi_viking','lumi_unicorn','lumi_mermaid','lumi_chef','lumi_graduate','lumi_detective',
     'lumi_photographer','lumi_traveler','lumi_ninja','lumi_painter','lumi_popstar','lumi_scientist','lumi_pirate','lumi_skater',
     'lumi_winter','lumi_fairy','lumi_princess','lumi_shepherd','lumi_scholar','lumi_striker','lumi_rocker','lumi_queen',
     'lumi_cowboy','lumi_astronaut','lumi_santa','lumi_hero','lumi_cook','lumi_investigator','lumi_gamer','lumi_artist',
     'lumi_pilot','lumi_beach','lumi_punk','lumi_ballerina','lumi_ninja_master','lumi_elf');
  if v_count <> 38 then raise exception 'esperava 38 fantasias ativas, achei %', v_count; end if;
  if exists (select 1 from public.lumi_items where id in ('lumi_unicorn','lumi_angel','lumi_chef') and price not in (150, 900)) then
    raise exception 'preço fora das faixas';
  end if;
  if (select price from public.lumi_items where id = 'lumi_chef') <> 150 then raise exception 'lumi_chef deveria custar 150'; end if;
  if (select price from public.lumi_items where id = 'lumi_unicorn') <> 900 then raise exception 'lumi_unicorn deveria custar 900'; end if;
  if exists (select 1 from public.lumi_items where id like 'lumi_%' and (id like '%wizard%' or id like '%mago%')) then
    raise exception 'a Lumi mago não faz parte do catálogo';
  end if;
  -- as skins antigas continuam como estavam
  if (select price from public.lumi_items where id = 'lumi_hiphop') <> 250 then raise exception 'a migração não deveria mexer nas skins antigas'; end if;
end;
$$;

-- O ranking e os perfis aceitam a fantasia equipada.
insert into public.user_account_state(user_id, progress_snapshot, progress_updated_at) values
 ('30000000-0000-4000-8000-00000000000b', '{"schemaVersion":1,"lumiWallet":{"equippedSkinId":"lumi_unicorn"}}', now());
do $$
begin
  if public.social_skin('30000000-0000-4000-8000-00000000000b') <> 'lumi_unicorn' then
    raise exception 'a fantasia equipada deveria aparecer no social';
  end if;
end;
$$;

rollback;
