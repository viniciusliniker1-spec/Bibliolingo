-- Fantasias da Lumi: 38 skins compradas com moedas. O app vende no próprio aparelho (carteira local); estas
-- linhas existem para o servidor reconhecer a skin equipada (ranking e perfis usam public.social_skin) e para o
-- catálogo da conta. A regra de liberação é {"kind":"none"} (como Lumi Intelectual e Lumi Hip-Hop), então o
-- servidor também aceita a compra pelo preço. A raridade só existe porque o catálogo exige o campo; o app não a exibe.
-- Aditiva e idempotente: pode ser reaplicada.
begin;

insert into public.lumi_items(id,name,description,category,price,rarity,asset_path,asset_status,unlock_rule,layer_order,anchor,active) values
 ('lumi_angel','Lumi Anjo','Asas de luz e uma auréola dourada para uma jornada abençoada.','skin',900,'legendary','assets/lumi/skins/lumi_angel.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_egyptian','Lumi Egípcia','Com o cetro de vida, direto das margens do Nilo.','skin',600,'epic','assets/lumi/skins/lumi_egyptian.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_viking','Lumi Viking','Elmo com chifres, escudo e machado para qualquer desafio.','skin',600,'epic','assets/lumi/skins/lumi_viking.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_unicorn','Lumi Unicórnio','Crina de arco-íris, chifre dourado e uma varinha de estrela.','skin',900,'legendary','assets/lumi/skins/lumi_unicorn.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_mermaid','Lumi Sereia','Cauda reluzente e bolhas de alegria no fundo do mar.','skin',600,'epic','assets/lumi/skins/lumi_mermaid.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_chef','Lumi Chef','Touca alta e uma bandeja pronta para servir o jantar.','skin',150,'common','assets/lumi/skins/lumi_chef.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_graduate','Lumi Formanda','Capelo, beca e diploma: mais uma etapa concluída.','skin',150,'common','assets/lumi/skins/lumi_graduate.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_detective','Lumi Detetive','Chapéu, casaco e lupa para investigar cada detalhe do texto.','skin',250,'uncommon','assets/lumi/skins/lumi_detective.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_photographer','Lumi Fotógrafa','Boné, câmera e um sorriso para registrar cada conquista.','skin',250,'uncommon','assets/lumi/skins/lumi_photographer.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_traveler','Lumi Viajante','Chapéu de palha, mochila e mala: hora de explorar.','skin',150,'common','assets/lumi/skins/lumi_traveler.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_ninja','Lumi Ninja','Rápida e silenciosa, aparece quando você menos espera.','skin',400,'rare','assets/lumi/skins/lumi_ninja.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_painter','Lumi Pintora','Boina, pincel e uma paleta cheia de cor.','skin',150,'common','assets/lumi/skins/lumi_painter.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_popstar','Lumi Pop Star','Óculos de estrela e microfone na mão para um show.','skin',250,'uncommon','assets/lumi/skins/lumi_popstar.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_scientist','Lumi Cientista','Jaleco, óculos redondos e um experimento borbulhando.','skin',250,'uncommon','assets/lumi/skins/lumi_scientist.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_pirate','Lumi Pirata','Tapa-olho, chapéu e espada para navegar em busca de tesouros.','skin',400,'rare','assets/lumi/skins/lumi_pirate.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_skater','Lumi Skatista','Boné virado, moletom e skate para manobrar pela trilha.','skin',150,'common','assets/lumi/skins/lumi_skater.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_winter','Lumi Inverno','Gorro, cachecol e uma bola de neve para brincar.','skin',150,'common','assets/lumi/skins/lumi_winter.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_fairy','Lumi Fada','Asas translúcidas, coroa de flores e uma varinha de estrela.','skin',600,'epic','assets/lumi/skins/lumi_fairy.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_princess','Lumi Princesa','Coroa de joias e um vestido rosa cheio de brilho.','skin',600,'epic','assets/lumi/skins/lumi_princess.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_shepherd','Lumi Pastora','Cajado e túnica para guiar o rebanho com cuidado.','skin',600,'epic','assets/lumi/skins/lumi_shepherd.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_scholar','Lumi Doutora','Capelo, óculos redondos e muito estudo no currículo.','skin',250,'uncommon','assets/lumi/skins/lumi_scholar.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_striker','Lumi Craque','Camisa 10, bola no pé e vontade de marcar um golaço.','skin',150,'common','assets/lumi/skins/lumi_striker.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_rocker','Lumi Roqueira','Guitarra elétrica, jaqueta de couro e muito som.','skin',400,'rare','assets/lumi/skins/lumi_rocker.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_queen','Lumi Rainha','Coroa de ouro e cetro real, com todo o charme da realeza.','skin',900,'legendary','assets/lumi/skins/lumi_queen.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_cowboy','Lumi Cowboy','Chapéu com estrela de xerife, lenço vermelho e botas.','skin',250,'uncommon','assets/lumi/skins/lumi_cowboy.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_astronaut','Lumi Astronauta','Traje espacial e capacete para explorar além das nuvens.','skin',400,'rare','assets/lumi/skins/lumi_astronaut.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_santa','Lumi Papai Noel','Gorro vermelho, barba de lã e um presente embrulhado.','skin',400,'rare','assets/lumi/skins/lumi_santa.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_hero','Lumi Super-Herói','Máscara, capa e muita coragem para salvar o dia.','skin',600,'epic','assets/lumi/skins/lumi_hero.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_cook','Lumi Cozinheira','Avental branco, touca e uma refeição fresquinha.','skin',150,'common','assets/lumi/skins/lumi_cook.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_investigator','Lumi Investigadora','Casaco, chapéu e lupa na mão: nenhum detalhe escapa.','skin',250,'uncommon','assets/lumi/skins/lumi_investigator.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_gamer','Lumi Gamer','Headphones, controle na mão e foco total na fase.','skin',150,'common','assets/lumi/skins/lumi_gamer.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_artist','Lumi Artista','Boina vermelha, avental respingado e a tela em branco.','skin',150,'common','assets/lumi/skins/lumi_artist.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_pilot','Lumi Piloto','Óculos de aviador, jaqueta de couro e um aviãozinho.','skin',250,'uncommon','assets/lumi/skins/lumi_pilot.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_beach','Lumi Caribe','Chapéu de flor, óculos escuros e um coco gelado.','skin',150,'common','assets/lumi/skins/lumi_beach.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_punk','Lumi Punk','Moicano roxo, jaqueta e atitude de sobra.','skin',250,'uncommon','assets/lumi/skins/lumi_punk.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_ballerina','Lumi Bailarina','Tutu cor-de-rosa e sapatilhas, com passos de dança.','skin',400,'rare','assets/lumi/skins/lumi_ballerina.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_ninja_master','Lumi Ninja Mestre','Faixa preta, chute certeiro e muito treino.','skin',400,'rare','assets/lumi/skins/lumi_ninja_master.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true),
 ('lumi_elf','Lumi Elfo','Gorro verde, roupa de ajudante e um presente para entregar.','skin',400,'rare','assets/lumi/skins/lumi_elf.png','approved','{"kind":"none"}',10,'{"x":0.5,"y":0.5,"scale":1}',true)
on conflict(id) do update set name=excluded.name,description=excluded.description,category=excluded.category,price=excluded.price,rarity=excluded.rarity,asset_path=excluded.asset_path,asset_status=excluded.asset_status,unlock_rule=excluded.unlock_rule,layer_order=excluded.layer_order,anchor=excluded.anchor,active=excluded.active,updated_at=now();

notify pgrst, 'reload schema';
commit;
