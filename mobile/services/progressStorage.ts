import AsyncStorage from "@react-native-async-storage/async-storage";
import { createInitialProgress } from "../domain/progress";
import type { ActiveLessonSession, MobileProgress } from "../types/progress";
import { LatestWriteQueue } from "../domain/latestWriteQueue";
import { scopedStorageKey, storageClaimKey } from "./accountScope";
import { probeInfo, probeTime } from "./startupProbe";
const STORAGE_KEY="@bibliolingo/mobile-progress/v1";
const progressWrites=new Map<string,LatestWriteQueue<MobileProgress>>();
function writesFor(userId?:string){const key=scopedStorageKey(STORAGE_KEY,userId);let queue=progressWrites.get(key);if(!queue){queue=new LatestWriteQueue<MobileProgress>(async(progress)=>deletedOwners.has(key)?undefined:AsyncStorage.setItem(key,probeTime("gravar progresso",()=>JSON.stringify(progress))));progressWrites.set(key,queue);}return queue;}
async function readOwnedRaw(userId?:string){const key=scopedStorageKey(STORAGE_KEY,userId);const owned=await AsyncStorage.getItem(key);if(owned||!userId)return owned;const claimedBy=await AsyncStorage.getItem(storageClaimKey(STORAGE_KEY));if(claimedBy&&claimedBy!==userId)return null;const legacy=await AsyncStorage.getItem(STORAGE_KEY);if(!legacy)return null;await AsyncStorage.setItem(key,legacy);await AsyncStorage.setItem(storageClaimKey(STORAGE_KEY),userId);return legacy;}
const strings=(value:unknown):value is string[]=>Array.isArray(value)&&value.every(item=>typeof item==="string");
function active(value:unknown):ActiveLessonSession|undefined{if(!value||typeof value!=="object")return;const s=value as Partial<ActiveLessonSession>;
 if(typeof s.activityId!=="string"||typeof s.stepIndex!=="number"||typeof s.correct!=="number"||typeof s.incorrect!=="number"||!strings(s.answeredQuestionIds)||typeof s.startedAt!=="string")return;
 const answers=s.answers&&typeof s.answers==="object"?Object.fromEntries(Object.entries(s.answers).filter((e):e is [string,boolean]=>typeof e[1]==="boolean")):{};return {...s,answers} as ActiveLessonSession;}
export function normalizeProgress(value:unknown):MobileProgress{const fallback=createInitialProgress();if(!value||typeof value!=="object")return fallback;const c=value as Partial<MobileProgress>;
 if(c.schemaVersion!==1||typeof c.xp!=="number"||typeof c.streak!=="number"||typeof c.bestStreak!=="number"||!strings(c.completedLessonIds)||!strings(c.completedCheckpointIds)||!strings(c.perfectLessonIds)||!strings(c.incorrectQuestionIds))return fallback;
 return {...fallback,...c,profile:{...fallback.profile,...c.profile},settings:{...fallback.settings,...c.settings,heartsEnabled:true},hearts:typeof c.hearts==="number"?c.hearts:fallback.hearts,
 attempts:Array.isArray(c.attempts)?c.attempts:[],earnedAchievementIds:strings(c.earnedAchievementIds)?c.earnedAchievementIds:[],activity:c.activity&&typeof c.activity==="object"?c.activity:{},
 promptsGenerated:c.promptsGenerated&&typeof c.promptsGenerated==="object"?c.promptsGenerated:{},bibleAnnotations:c.bibleAnnotations&&typeof c.bibleAnnotations==="object"?c.bibleAnnotations:{},bibleStudyNotes:Array.isArray(c.bibleStudyNotes)?c.bibleStudyNotes:[],
 learnedGreekLexemeIds:strings(c.learnedGreekLexemeIds)?c.learnedGreekLexemeIds:[],greekSkills:c.greekSkills&&typeof c.greekSkills==="object"?c.greekSkills:{},
 ignoredRecommendationIds:strings(c.ignoredRecommendationIds)?c.ignoredRecommendationIds.slice(-100):[],recentRecommendationIds:strings(c.recentRecommendationIds)?c.recentRecommendationIds.slice(-20):[],
 personalGoals:Array.isArray(c.personalGoals)?c.personalGoals:[],planEnrollments:Array.isArray(c.planEnrollments)?c.planEnrollments:[],
 planCompletionEvents:Array.isArray(c.planCompletionEvents)?c.planCompletionEvents:[],planChangeEvents:Array.isArray(c.planChangeEvents)?c.planChangeEvents:[],
 missionAssignments:Array.isArray(c.missionAssignments)?c.missionAssignments:[],missionEvents:Array.isArray(c.missionEvents)?c.missionEvents:[],
 lumiWallet:c.lumiWallet&&Array.isArray(c.lumiWallet.purchases)?c.lumiWallet:undefined,
 reviewItems:Array.isArray(c.reviewItems)?c.reviewItems.filter(item=>item&&typeof item.questionId==="string"):[],activeLesson:active(c.activeLesson)};
}
export async function loadProgress(userId?:string){const startedAt=globalThis.performance?.now?.()??Date.now();try{const raw=await readOwnedRaw(userId);probeInfo("progresso KB",Math.round((raw?.length??0)/1024));const readAt=globalThis.performance?.now?.()??Date.now();const result=raw?probeTime("ler progresso",()=>normalizeProgress(JSON.parse(raw))):createInitialProgress();const finishedAt=globalThis.performance?.now?.()??Date.now();console.info("[BibliolingoPerf] progress_storage_read_ms="+Math.round(readAt-startedAt));console.info("[BibliolingoPerf] progress_parse_normalize_ms="+Math.round(finishedAt-readAt));return result;}catch{console.info("[BibliolingoPerf] progress_hydration_fallback=1");return createInitialProgress();}}
export function scheduleProgressSave(progress:MobileProgress,userId?:string){writesFor(userId).schedule(progress);}
export function flushProgressSave(userId?:string){return writesFor(userId).flush();}
export async function saveProgress(progress:MobileProgress,userId?:string){await writesFor(userId).writeNow(progress);}
export async function replaceProgress(progress:MobileProgress,userId?:string){await saveProgress(normalizeProgress(progress),userId);}
const deletedOwners=new Set<string>();
/** Exclusão de conta: descarta a gravação pendente e apaga o progresso dessa conta neste aparelho. */
export async function deleteOwnedProgress(userId:string){const key=scopedStorageKey(STORAGE_KEY,userId);deletedOwners.add(key);await flushProgressSave(userId).catch(()=>undefined);await AsyncStorage.removeItem(key);}
