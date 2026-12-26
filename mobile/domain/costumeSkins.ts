import type { LumiRarity, LumiSkinId } from "../../src/domain/lumi";

/**
 * Fantasias da Lumi: skins compradas com moedas. O preço é a única diferença entre elas na loja
 * (nenhuma raridade aparece no app); `rarity` existe só porque o catálogo do servidor exige o campo.
 */
export interface CostumeSkin {
  skinId: LumiSkinId;
  name: string;
  price: number;
  description: string;
}

export const COSTUME_SKINS: readonly CostumeSkin[] = [
  { skinId: "lumi_angel", name: "Lumi Anjo", price: 900, description: "Asas de luz e uma auréola dourada para uma jornada abençoada." },
  { skinId: "lumi_egyptian", name: "Lumi Egípcia", price: 600, description: "Com o cetro de vida, direto das margens do Nilo." },
  { skinId: "lumi_viking", name: "Lumi Viking", price: 600, description: "Elmo com chifres, escudo e machado para qualquer desafio." },
  { skinId: "lumi_unicorn", name: "Lumi Unicórnio", price: 900, description: "Crina de arco-íris, chifre dourado e uma varinha de estrela." },
  { skinId: "lumi_mermaid", name: "Lumi Sereia", price: 600, description: "Cauda reluzente e bolhas de alegria no fundo do mar." },
  { skinId: "lumi_chef", name: "Lumi Chef", price: 150, description: "Touca alta e uma bandeja pronta para servir o jantar." },
  { skinId: "lumi_graduate", name: "Lumi Formanda", price: 150, description: "Capelo, beca e diploma: mais uma etapa concluída." },
  { skinId: "lumi_detective", name: "Lumi Detetive", price: 250, description: "Chapéu, casaco e lupa para investigar cada detalhe do texto." },
  { skinId: "lumi_photographer", name: "Lumi Fotógrafa", price: 250, description: "Boné, câmera e um sorriso para registrar cada conquista." },
  { skinId: "lumi_traveler", name: "Lumi Viajante", price: 150, description: "Chapéu de palha, mochila e mala: hora de explorar." },
  { skinId: "lumi_ninja", name: "Lumi Ninja", price: 400, description: "Rápida e silenciosa, aparece quando você menos espera." },
  { skinId: "lumi_painter", name: "Lumi Pintora", price: 150, description: "Boina, pincel e uma paleta cheia de cor." },
  { skinId: "lumi_popstar", name: "Lumi Pop Star", price: 250, description: "Óculos de estrela e microfone na mão para um show." },
  { skinId: "lumi_scientist", name: "Lumi Cientista", price: 250, description: "Jaleco, óculos redondos e um experimento borbulhando." },
  { skinId: "lumi_pirate", name: "Lumi Pirata", price: 400, description: "Tapa-olho, chapéu e espada para navegar em busca de tesouros." },
  { skinId: "lumi_skater", name: "Lumi Skatista", price: 150, description: "Boné virado, moletom e skate para manobrar pela trilha." },
  { skinId: "lumi_winter", name: "Lumi Inverno", price: 150, description: "Gorro, cachecol e uma bola de neve para brincar." },
  { skinId: "lumi_fairy", name: "Lumi Fada", price: 600, description: "Asas translúcidas, coroa de flores e uma varinha de estrela." },
  { skinId: "lumi_princess", name: "Lumi Princesa", price: 600, description: "Coroa de joias e um vestido rosa cheio de brilho." },
  { skinId: "lumi_shepherd", name: "Lumi Pastora", price: 600, description: "Cajado e túnica para guiar o rebanho com cuidado." },
  { skinId: "lumi_scholar", name: "Lumi Doutora", price: 250, description: "Capelo, óculos redondos e muito estudo no currículo." },
  { skinId: "lumi_striker", name: "Lumi Craque", price: 150, description: "Camisa 10, bola no pé e vontade de marcar um golaço." },
  { skinId: "lumi_rocker", name: "Lumi Roqueira", price: 400, description: "Guitarra elétrica, jaqueta de couro e muito som." },
  { skinId: "lumi_queen", name: "Lumi Rainha", price: 900, description: "Coroa de ouro e cetro real, com todo o charme da realeza." },
  { skinId: "lumi_cowboy", name: "Lumi Cowboy", price: 250, description: "Chapéu com estrela de xerife, lenço vermelho e botas." },
  { skinId: "lumi_astronaut", name: "Lumi Astronauta", price: 400, description: "Traje espacial e capacete para explorar além das nuvens." },
  { skinId: "lumi_santa", name: "Lumi Papai Noel", price: 400, description: "Gorro vermelho, barba de lã e um presente embrulhado." },
  { skinId: "lumi_hero", name: "Lumi Super-Herói", price: 600, description: "Máscara, capa e muita coragem para salvar o dia." },
  { skinId: "lumi_cook", name: "Lumi Cozinheira", price: 150, description: "Avental branco, touca e uma refeição fresquinha." },
  { skinId: "lumi_investigator", name: "Lumi Investigadora", price: 250, description: "Casaco, chapéu e lupa na mão: nenhum detalhe escapa." },
  { skinId: "lumi_gamer", name: "Lumi Gamer", price: 150, description: "Headphones, controle na mão e foco total na fase." },
  { skinId: "lumi_artist", name: "Lumi Artista", price: 150, description: "Boina vermelha, avental respingado e a tela em branco." },
  { skinId: "lumi_pilot", name: "Lumi Piloto", price: 250, description: "Óculos de aviador, jaqueta de couro e um aviãozinho." },
  { skinId: "lumi_beach", name: "Lumi Caribe", price: 150, description: "Chapéu de flor, óculos escuros e um coco gelado." },
  { skinId: "lumi_punk", name: "Lumi Punk", price: 250, description: "Moicano roxo, jaqueta e atitude de sobra." },
  { skinId: "lumi_ballerina", name: "Lumi Bailarina", price: 400, description: "Tutu cor-de-rosa e sapatilhas, com passos de dança." },
  { skinId: "lumi_ninja_master", name: "Lumi Ninja Mestre", price: 400, description: "Faixa preta, chute certeiro e muito treino." },
  { skinId: "lumi_elf", name: "Lumi Elfo", price: 400, description: "Gorro verde, roupa de ajudante e um presente para entregar." },
];

/** Faixas de preço, das fantasias mais comuns às mais raras. */
export const COSTUME_PRICE_TIERS = [150, 250, 400, 600, 900] as const;

const RARITY_BY_PRICE: Record<number, LumiRarity> = { 150: "common", 250: "uncommon", 400: "rare", 600: "epic", 900: "legendary" };

/** Só para o catálogo do servidor; não é exibido. */
export function costumeRarity(skin: CostumeSkin): LumiRarity {
  return RARITY_BY_PRICE[skin.price] ?? "common";
}

const BY_ID = new Map(COSTUME_SKINS.map((skin) => [skin.skinId, skin]));
export function costumeSkinById(id: string) {
  return BY_ID.get(id as LumiSkinId);
}
