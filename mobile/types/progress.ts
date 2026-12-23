import type {
  ActivityDay,
  BibleAnnotation,
  BibleLocation,
  BibleStudyNote,
  GreekSkillProgress,
  QuestionAttempt,
  ReviewItem,
  UserProfile,
  UserSettings
} from "../../src/types/progress";
export interface ActiveLessonSession {activityId:string;journeyMode?:"canonical"|"individual";journeyBookId?:string;stepIndex:number;correct:number;incorrect:number;answeredQuestionIds:string[];answers:Record<string,boolean>;startedAt:string;}
export interface MobileProgress {
 schemaVersion:1;xp:number;hearts:number;streak:number;bestStreak:number;lastStudyDate?:string;
 completedLessonIds:string[];completedCheckpointIds:string[];perfectLessonIds:string[];incorrectQuestionIds:string[];
 reviewItems:ReviewItem[];activeLesson?:ActiveLessonSession;profile:UserProfile;settings:UserSettings;attempts:QuestionAttempt[];
 earnedAchievementIds:string[];activity:Record<string,ActivityDay>;promptsGenerated:Record<string,number>;bibleLocation?:BibleLocation;
 bibleAnnotations:Record<string,BibleAnnotation>;bibleStudyNotes:BibleStudyNote[];learnedGreekLexemeIds:string[];greekSkills:Record<string,GreekSkillProgress>;
 ignoredRecommendationIds:string[];recentRecommendationIds:string[];personalGoals:import("../../src/domain/studyPlans").PersonalGoal[];
 planEnrollments:import("../../src/domain/studyPlans").PlanEnrollment[];planCompletionEvents:import("../../src/domain/studyPlans").PlanCompletionEvent[];
 planChangeEvents:import("../../src/domain/studyPlans").PlanChangeEvent[];
 missionAssignments:import("../../src/domain/missions").MissionAssignment[];missionEvents:import("../../src/domain/missions").MissionEvent[];storageRevision:number;
 /** Carteira da Lumi calculada no aparelho (compras e skin equipada). */
 lumiWallet?:import("../domain/lumiWallet").LumiWalletState;
}
export interface CompletionResult {progress:MobileProgress;xpEarned:number;/** Primeira vez que a atividade é aprovada (só ela dá bônus e moedas). */firstCompletion:boolean;accuracy:number;passed:boolean;}
