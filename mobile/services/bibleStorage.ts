import AsyncStorage from "@react-native-async-storage/async-storage";
import * as FileSystem from "expo-file-system/legacy";
import type { BibleBookMeta } from "../../src/content/bible/catalog";
import { BIBLE_TRANSLATION, loadBibleBook, type BibleBookData } from "../../src/services/bible";
import type { BibleAnnotation, BibleLocation } from "../../src/types/progress";

const BOOK_PREFIX="@bibliolingo/bible-book/v1/";
const READER_KEY="@bibliolingo/bible-reader/v1";
const ANNOTATIONS_KEY="@bibliolingo/bible-annotations/v1";

function validBook(value:unknown):value is BibleBookData{
 if(!value||typeof value!=="object")return false;
 const candidate=value as Partial<BibleBookData>;
 return typeof candidate.book==="string"&&Array.isArray(candidate.chapters)&&candidate.chapters.every(chapter=>
  typeof chapter?.chapter==="number"&&Array.isArray(chapter.verses)&&chapter.verses.every(verse=>typeof verse?.number==="number"&&typeof verse?.text==="string")
 );
}

const TRANSLATION_KEY="@bibliolingo/bible-translation/v1";
export async function loadPreferredBibleTranslation(){try{return (await AsyncStorage.getItem(TRANSLATION_KEY))??undefined;}catch{return undefined;}}
export async function savePreferredBibleTranslation(id:string){await AsyncStorage.setItem(TRANSLATION_KEY,id).catch(()=>undefined);}

// Os livros baixados ficam em arquivos, fora do AsyncStorage: no Android o AsyncStorage
// tem 6 MB no total e é o mesmo banco do progresso. Com a Bíblia inteira em cache ele
// enchia e o progresso deixava de ser gravado sem aviso.
const BOOK_DIR=FileSystem.documentDirectory?FileSystem.documentDirectory+"bible-books/v1/":undefined;

function legacyBookKey(osis:string,translationId:string){
 // A Almeida mantinha a chave antiga, sem o id da tradução.
 return translationId===BIBLE_TRANSLATION.id?BOOK_PREFIX+osis:BOOK_PREFIX+translationId+"/"+osis;
}
function parseBook(raw:string|null|undefined,osis:string){
 if(!raw)return undefined;
 try{const parsed:unknown=JSON.parse(raw);return validBook(parsed)&&parsed.book===osis?parsed:undefined;}catch{return undefined;}
}
async function readBookFile(dir:string,osis:string){
 try{const uri=dir+osis+".json";const info=await FileSystem.getInfoAsync(uri);return info.exists?await FileSystem.readAsStringAsync(uri):undefined;}catch{return undefined;}
}
async function writeBookFile(dir:string,osis:string,raw:string){
 try{await FileSystem.makeDirectoryAsync(dir,{intermediates:true}).catch(()=>undefined);await FileSystem.writeAsStringAsync(dir+osis+".json",raw);return true;}catch{return false;}
}

export async function loadCachedBibleBook(book:BibleBookMeta,translationId:string=BIBLE_TRANSLATION.id){
 const legacyKey=legacyBookKey(book.osis,translationId);
 if(BOOK_DIR){
  const dir=BOOK_DIR+encodeURIComponent(translationId)+"/";
  const cached=parseBook(await readBookFile(dir,book.osis),book.osis);
  if(cached)return cached;
  // Migra o que já estava no AsyncStorage para arquivo e libera o espaço do progresso.
  const legacyRaw=await AsyncStorage.getItem(legacyKey).catch(()=>null);
  const legacy=parseBook(legacyRaw,book.osis);
  if(legacy&&legacyRaw){if(await writeBookFile(dir,book.osis,legacyRaw))await AsyncStorage.removeItem(legacyKey).catch(()=>undefined);return legacy;}
  const loaded=await loadBibleBook(book,undefined,translationId);
  await writeBookFile(dir,book.osis,JSON.stringify(loaded));
  return loaded;
 }
 // Na web não há sistema de arquivos: segue no armazenamento do navegador.
 const cached=parseBook(await AsyncStorage.getItem(legacyKey).catch(()=>null),book.osis);
 if(cached)return cached;
 const loaded=await loadBibleBook(book,undefined,translationId);
 await AsyncStorage.setItem(legacyKey,JSON.stringify(loaded)).catch(()=>undefined);
 return loaded;
}

export async function loadBibleReaderLocation():Promise<BibleLocation|undefined>{
 try{const raw=await AsyncStorage.getItem(READER_KEY);if(!raw)return undefined;const value=JSON.parse(raw) as Partial<BibleLocation>;
  return typeof value.bookOsis==="string"&&typeof value.chapter==="number"?{translationId:"almeida-1819",bookOsis:value.bookOsis,chapter:value.chapter,verse:value.verse}:undefined;
 }catch{return undefined;}
}
export async function saveBibleReaderLocation(location:BibleLocation){await AsyncStorage.setItem(READER_KEY,JSON.stringify(location));}
export async function loadBibleAnnotations():Promise<Record<string,BibleAnnotation>>{
 try{const raw=await AsyncStorage.getItem(ANNOTATIONS_KEY);const value=raw?JSON.parse(raw):{};return value&&typeof value==="object"?value:{};}catch{return {};}
}
export async function saveBibleAnnotation(annotation:BibleAnnotation){
 const all=await loadBibleAnnotations();
 if(!annotation.bookmarked&&!annotation.note.trim())delete all[annotation.id];else all[annotation.id]=annotation;
 await AsyncStorage.setItem(ANNOTATIONS_KEY,JSON.stringify(all));return all;
}
