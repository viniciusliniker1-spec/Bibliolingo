export const lumiCategories = ["skin", "head", "glasses", "outfit", "backpack", "special", "celebration"] as const;
export type LumiCategory = typeof lumiCategories[number];
export const lumiSkinIds = ["lumi_base", "lumi_oculos", "lumi_hiphop", "lumi_eva", "lumi_moises", "lumi_levitico", "lumi_numeros", "lumi_deuteronomio",
  "lumi_joshua", "lumi_judges", "lumi_ruth", "lumi_1_samuel", "lumi_2_samuel", "lumi_1_kings", "lumi_2_kings", "lumi_1_chronicles", "lumi_2_chronicles", "lumi_ezra", "lumi_nehemiah", "lumi_esther", "lumi_job", "lumi_psalms", "lumi_proverbs", "lumi_ecclesiastes", "lumi_song_of_songs", "lumi_isaiah", "lumi_jeremiah", "lumi_daniel", "lumi_hosea", "lumi_joel", "lumi_amos", "lumi_obadiah", "lumi_jonah", "lumi_micah", "lumi_nahum", "lumi_habakkuk", "lumi_zephaniah", "lumi_haggai", "lumi_zechariah", "lumi_malachi", "lumi_matthew", "lumi_mark", "lumi_luke", "lumi_john", "lumi_acts", "lumi_romans", "lumi_1_corinthians", "lumi_2_corinthians", "lumi_galatians", "lumi_ephesians", "lumi_philippians", "lumi_colossians", "lumi_1_thessalonians", "lumi_2_thessalonians", "lumi_1_timothy", "lumi_2_timothy", "lumi_titus", "lumi_philemon", "lumi_hebrews", "lumi_james", "lumi_1_peter", "lumi_2_peter", "lumi_1_john", "lumi_2_john", "lumi_3_john", "lumi_jude", "lumi_revelation",
  // Fantasias: skins compradas com moedas
  "lumi_angel", "lumi_egyptian", "lumi_viking", "lumi_unicorn", "lumi_mermaid", "lumi_chef", "lumi_graduate", "lumi_detective", "lumi_photographer", "lumi_traveler", "lumi_ninja", "lumi_painter", "lumi_popstar", "lumi_scientist", "lumi_pirate", "lumi_skater", "lumi_winter", "lumi_fairy", "lumi_princess", "lumi_shepherd", "lumi_scholar", "lumi_striker", "lumi_rocker", "lumi_queen", "lumi_cowboy", "lumi_astronaut", "lumi_santa", "lumi_hero", "lumi_cook", "lumi_investigator", "lumi_gamer", "lumi_artist", "lumi_pilot", "lumi_beach", "lumi_punk", "lumi_ballerina", "lumi_ninja_master", "lumi_elf"
] as const;
export type LumiSkinId = typeof lumiSkinIds[number];
export type LumiRarity = "common" | "uncommon" | "rare" | "epic" | "legendary";
export type LumiAssetStatus = "approved" | "pending";
export type LumiStoreFilter = "all" | "available" | "locked" | "owned";

export interface LumiItem {
  id: string;
  name: string;
  description: string;
  category: LumiCategory;
  price: number;
  rarity: LumiRarity;
  assetPath?: string;
  assetStatus: LumiAssetStatus;
  unlockRule: { kind: "none" } | { kind: "achievement" | "achievement_purchase"; achievement_id: string };
  layerOrder: number;
  anchor: { x: number; y: number; scale: number };
  active: boolean;
}

export interface LumiInventoryEntry {
  itemId: string;
  acquiredAt: string;
  acquisitionType: "purchase" | "achievement" | "migration" | "grant";
}
export interface LumiEquipmentEntry { category: LumiCategory; itemId: string; updatedAt: string }
export interface LumiTransaction {
  id: string; amount: number; transactionType: string; sourceEventId: string;
  itemId?: string; balanceAfter: number; createdAt: string;
}
export interface LumiAccountState {
  balance: number; items: LumiItem[]; inventory: LumiInventoryEntry[];
  equipment: LumiEquipmentEntry[]; transactions: LumiTransaction[]; profilePhotoPath?: string;
}

export const lumiRewardValues = { completedLesson: 5, checkpoint: 25, completedBook: 100, eligibleAchievement: 30 } as const;
export const lumiStoreFilterLabels: Record<LumiStoreFilter,string> = {
  all: "Todas", available: "Disponíveis", locked: "Bloqueadas", owned: "Adquiridas"
};

export function isLumiSkinId(value: string): value is LumiSkinId {
  return (lumiSkinIds as readonly string[]).includes(value);
}
export function isLumiItemUnlocked(item: LumiItem, achievementIds: readonly string[]) {
  if (item.unlockRule.kind === "none") return true;
  return achievementIds.includes(item.unlockRule.achievement_id);
}
export function getLumiItemState(
  item: LumiItem,
  state: Pick<LumiAccountState, "balance" | "inventory" | "equipment">,
  achievementIds: readonly string[]
): "locked" | "available" | "owned" | "equipped" {
  if (state.equipment.some((entry) => entry.itemId === item.id)) return "equipped";
  if (state.inventory.some((entry) => entry.itemId === item.id)) return "owned";
  if (!isLumiItemUnlocked(item, achievementIds)) return "locked";
  return "available";
}
export function getEquippedLumiSkinId(state: Pick<LumiAccountState,"equipment">): LumiSkinId {
  const id=state.equipment.find(entry=>entry.category==="skin")?.itemId;
  return id && isLumiSkinId(id) ? id : "lumi_base";
}
export function filterLumiItems(
  items: readonly LumiItem[], filter: LumiStoreFilter,
  state: Pick<LumiAccountState,"balance"|"inventory"|"equipment">,
  achievementIds: readonly string[]
) {
  return items.filter(item => {
    if (item.category !== "skin") return false;
    const status=getLumiItemState(item,state,achievementIds);
    if (filter==="all") return true;
    if (filter==="available") return status==="available";
    if (filter==="locked") return status==="locked";
    return status==="owned" || status==="equipped";
  });
}
export function normalizeLumiItem(row: Record<string, unknown>): LumiItem {
  const category = lumiCategories.includes(row.category as LumiCategory) ? row.category as LumiCategory : "skin";
  const candidateRule = row.unlock_rule && typeof row.unlock_rule === "object" ? row.unlock_rule as LumiItem["unlockRule"] : { kind: "none" } as const;
  const rule = candidateRule.kind === "achievement" || candidateRule.kind === "achievement_purchase"
    ? candidateRule : { kind: "none" } as const;
  const anchor = row.anchor && typeof row.anchor === "object" ? row.anchor as LumiItem["anchor"] : { x: .5, y: .5, scale: 1 };
  return {
    id:String(row.id??""), name:String(row.name??""), description:String(row.description??""), category,
    price:Math.max(0,Number(row.price??0)),
    rarity:(["common","uncommon","rare","epic","legendary"].includes(String(row.rarity))?row.rarity:"common") as LumiRarity,
    assetPath:row.asset_path?String(row.asset_path):undefined,
    assetStatus:row.asset_status==="approved"?"approved":"pending",
    unlockRule:rule, layerOrder:Number(row.layer_order??10), anchor, active:row.active!==false
  };
}
export const lumiCategoryLabels: Record<LumiCategory,string> = {
  skin:"Skins",head:"Cabeça",glasses:"Óculos",outfit:"Roupas",backpack:"Mochilas",special:"Especiais",celebration:"Comemorativos"
};
