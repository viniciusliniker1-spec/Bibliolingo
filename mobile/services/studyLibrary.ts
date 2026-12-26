import AsyncStorage from "@react-native-async-storage/async-storage";
import { daysBetween, memoryOfCard, scheduleReview, type Grade } from "../domain/fsrs";
import { normalizeMemoryPrefs, type MemoryPrefs } from "../domain/memorySession";

const NOTEBOOK_KEY="@bibliolingo/study-notebook/v1";
const MEMORY_KEY="@bibliolingo/verse-memory/v1";

export type NotebookKind="verse"|"original-word"|"lesson";
export interface NotebookItem{id:string;kind:NotebookKind;title:string;body:string;reference?:string;route?:string;createdAt:string;updatedAt:string}
export interface VerseMemoryCard{id:string;reference:string;text:string;box:number;dueDate:string;createdAt:string;lastReviewedAt?:string;correctReviews:number;incorrectReviews:number;/** FSRS: só existe em cartões revisados depois dessa mudança; os antigos são convertidos na primeira revisão. */stability?:number;difficulty?:number;lapses?:number}

function array<T>(raw:string|null):T[]{if(!raw)return[];try{const value=JSON.parse(raw);return Array.isArray(value)?value:[];}catch{return[];}}
export async function loadNotebook(){return array<NotebookItem>(await AsyncStorage.getItem(NOTEBOOK_KEY));}
export async function saveNotebookItem(input:Omit<NotebookItem,"createdAt"|"updatedAt">){
 const current=await loadNotebook();const now=new Date().toISOString();const previous=current.find(item=>item.id===input.id);
 const item:NotebookItem={...input,createdAt:previous?.createdAt??now,updatedAt:now};
 const next=[item,...current.filter(entry=>entry.id!==item.id)].slice(0,500);
 await AsyncStorage.setItem(NOTEBOOK_KEY,JSON.stringify(next));return item;
}
export async function removeNotebookItem(id:string){const next=(await loadNotebook()).filter(item=>item.id!==id);await AsyncStorage.setItem(NOTEBOOK_KEY,JSON.stringify(next));}

export async function loadMemoryCards(){return array<VerseMemoryCard>(await AsyncStorage.getItem(MEMORY_KEY));}
export async function addVerseMemoryCard(input:{id:string;reference:string;text:string}){
 const current=await loadMemoryCards();const previous=current.find(item=>item.id===input.id);if(previous)return previous;
 const now=new Date().toISOString();const item:VerseMemoryCard={...input,box:0,dueDate:now.slice(0,10),createdAt:now,correctReviews:0,incorrectReviews:0};
 await AsyncStorage.setItem(MEMORY_KEY,JSON.stringify([item,...current]));return item;
}
/** Guarda vários versículos de uma vez (coleções): uma leitura e uma gravação só; os que já existem ficam como estão. */
export async function addVerseMemoryCards(inputs:{id:string;reference:string;text:string}[]){
 const current=await loadMemoryCards();const known=new Set(current.map(item=>item.id));const now=new Date().toISOString();const added:VerseMemoryCard[]=[];
 for(const input of inputs){if(known.has(input.id))continue;known.add(input.id);added.push({...input,box:0,dueDate:now.slice(0,10),createdAt:now,correctReviews:0,incorrectReviews:0});}
 if(added.length)await AsyncStorage.setItem(MEMORY_KEY,JSON.stringify([...added.reverse(),...current]));
 return added.length;
}
function localDateAfter(days:number){const date=new Date();date.setDate(date.getDate()+days);return [date.getFullYear(),String(date.getMonth()+1).padStart(2,"0"),String(date.getDate()).padStart(2,"0")].join("-");}
export async function reviewMemoryCard(id:string,remembered:boolean){
 const current=await loadMemoryCards();const intervals=[0,1,3,7,14,30];let updated:VerseMemoryCard|undefined;
 const next=current.map(card=>{if(card.id!==id)return card;const box=remembered?Math.min(5,card.box+1):0;updated={...card,box,dueDate:localDateAfter(intervals[box]),lastReviewedAt:new Date().toISOString(),correctReviews:card.correctReviews+(remembered?1:0),incorrectReviews:card.incorrectReviews+(remembered?0:1)};return updated;});
 await AsyncStorage.setItem(MEMORY_KEY,JSON.stringify(next));return updated;
}
export async function removeMemoryCard(id:string){const next=(await loadMemoryCards()).filter(item=>item.id!==id);await AsyncStorage.setItem(MEMORY_KEY,JSON.stringify(next));}

// ---------- Palavras originais (flashcards) ----------
const WORDS_KEY="@bibliolingo/word-memory/v1";
export type WordLanguage="grc"|"hbo"|"arc";
export interface WordMemoryCard{id:string;language:WordLanguage;lemma:string;transliteration:string;meaning:string;strong:string;box:number;dueDate:string;createdAt:string;lastReviewedAt?:string;correctReviews:number;incorrectReviews:number}
export async function loadWordCards(){return array<WordMemoryCard>(await AsyncStorage.getItem(WORDS_KEY));}
export async function addWordCard(input:Pick<WordMemoryCard,"id"|"language"|"lemma"|"transliteration"|"meaning"|"strong">){
 const current=await loadWordCards();const previous=current.find(item=>item.id===input.id);if(previous)return previous;
 const now=new Date().toISOString();const item:WordMemoryCard={...input,box:0,dueDate:localDateAfter(0),createdAt:now,correctReviews:0,incorrectReviews:0};
 await AsyncStorage.setItem(WORDS_KEY,JSON.stringify([item,...current]));return item;
}
export async function reviewWordCard(id:string,remembered:boolean){
 const current=await loadWordCards();const intervals=[0,1,3,7,14,30];let updated:WordMemoryCard|undefined;
 const next=current.map(card=>{if(card.id!==id)return card;const box=remembered?Math.min(5,card.box+1):Math.max(0,card.box-1);updated={...card,box,dueDate:localDateAfter(intervals[box]),lastReviewedAt:new Date().toISOString(),correctReviews:card.correctReviews+(remembered?1:0),incorrectReviews:card.incorrectReviews+(remembered?0:1)};return updated;});
 await AsyncStorage.setItem(WORDS_KEY,JSON.stringify(next));return updated;
}
export async function removeWordCard(id:string){const next=(await loadWordCards()).filter(item=>item.id!==id);await AsyncStorage.setItem(WORDS_KEY,JSON.stringify(next));}
/** Revisão de versículo com nota: o nível pode subir mais de um degrau quando o treino sai perfeito. */
export async function setMemoryCardLevel(id:string,box:number){
 const current=await loadMemoryCards();const intervals=[0,1,3,7,14,30];const level=Math.max(0,Math.min(5,box));let updated:VerseMemoryCard|undefined;
 const next=current.map(card=>{if(card.id!==id)return card;const improved=level>card.box;updated={...card,box:level,dueDate:localDateAfter(intervals[level]),lastReviewedAt:new Date().toISOString(),correctReviews:card.correctReviews+(improved?1:0),incorrectReviews:card.incorrectReviews+(improved?0:1)};return updated;});
 await AsyncStorage.setItem(MEMORY_KEY,JSON.stringify(next));return updated;
}
/**
 * Revisão de versículo com agenda FSRS: o nível (box) continua mandando na escada de treino, e a data da
 * próxima revisão vem da estabilidade e da dificuldade guardadas no cartão (convertidas do nível em cartões antigos).
 */
export async function recordMemoryReview(id:string,input:{level:number;grade:Grade;now?:Date}){
 const now=input.now??new Date();const current=await loadMemoryCards();const level=Math.max(0,Math.min(5,input.level));let updated:VerseMemoryCard|undefined;
 const next=current.map(card=>{if(card.id!==id)return card;const result=scheduleReview(memoryOfCard(card),input.grade,daysBetween(card.lastReviewedAt,now));const improved=level>card.box;
  updated={...card,box:level,dueDate:localDateAfter(result.days),lastReviewedAt:now.toISOString(),correctReviews:card.correctReviews+(improved?1:0),incorrectReviews:card.incorrectReviews+(improved?0:1),stability:result.memory.stability,difficulty:result.memory.difficulty,lapses:(card.lapses??0)+(input.grade===1?1:0)};return updated;});
 await AsyncStorage.setItem(MEMORY_KEY,JSON.stringify(next));return updated;
}

// ---------- Preferências da revisão (limite por sessão, embaralhar) ----------
const MEMORY_PREFS_KEY="@bibliolingo/memory-prefs/v1";
export async function loadMemoryPrefs():Promise<MemoryPrefs>{try{const raw=await AsyncStorage.getItem(MEMORY_PREFS_KEY);return normalizeMemoryPrefs(raw?JSON.parse(raw):undefined);}catch{return normalizeMemoryPrefs(undefined);}}
export async function saveMemoryPrefs(prefs:MemoryPrefs){await AsyncStorage.setItem(MEMORY_PREFS_KEY,JSON.stringify(normalizeMemoryPrefs(prefs))).catch(()=>undefined);}
