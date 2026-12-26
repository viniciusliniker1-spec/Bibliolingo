import { Component, lazy, Suspense, type ErrorInfo, type ReactNode } from "react";
import { HashRouter, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { AppShell } from "./app/AppShell";
import { Home } from "./features/journey/Home";
import { LessonPlayer } from "./features/lesson/LessonPlayer";
import { Onboarding } from "./features/onboarding/Onboarding";
import { FormationAccessGate } from "./features/formation/FormationAccessGate";
import { AppProvider, useApp } from "./state/AppContext";
import { AuthProvider } from "./auth/AuthContext";
import { LumiProvider } from "./lumi/LumiContext";
import { LumiStore } from "./features/lumi/LumiStore";

const Achievements = lazy(() =>
  import("./features/achievements/Achievements").then((module) => ({ default: module.Achievements }))
);
const Bible = lazy(() =>
  import("./features/bible/Bible").then((module) => ({ default: module.Bible }))
);
const Profile = lazy(() =>
  import("./features/profile/Profile").then((module) => ({ default: module.Profile }))
);
const NotificationSettings = lazy(() =>
  import("./features/profile/NotificationSettings").then((module) => ({ default: module.NotificationSettings }))
);
const Phase4Preview = lazy(() =>
  import("./features/preview/Phase4Preview").then((module) => ({ default: module.Phase4Preview }))
);
const Study = lazy(() =>
  import("./features/review/Study").then((module) => ({ default: module.Study }))
);
const Plans = lazy(() =>
  import("./features/plans/Plans").then((module) => ({ default: module.Plans }))
);
const Missions = lazy(() =>
  import("./features/missions/Missions").then((module) => ({ default: module.Missions }))
);
const LearningDashboard = lazy(() =>
  import("./features/dashboard/LearningDashboard").then((module) => ({ default: module.LearningDashboard }))
);
const Account = lazy(() =>
  import("./auth/Account").then((module) => ({ default: module.Account }))
);
const DeepenHub = lazy(() =>
  import("./features/deepen/DeepenHub").then((module) => ({ default: module.DeepenHub }))
);
const DeepenPlayer = lazy(() =>
  import("./features/deepen/DeepenPlayer").then((module) => ({ default: module.DeepenPlayer }))
);
const GreekHub = lazy(() =>
  import("./features/greek/GreekHub").then((module) => ({ default: module.GreekHub }))
);
const GreekPlayer = lazy(() =>
  import("./features/greek/GreekPlayer").then((module) => ({ default: module.GreekPlayer }))
);
const GreekDictionary = lazy(() =>
  import("./features/greek/GreekDictionary").then((module) => ({ default: module.GreekDictionary }))
);

const FormationHub = lazy(() =>
  import("./features/formation/FormationHub").then((module) => ({ default: module.FormationHub }))
);
const FormationPlayer = lazy(() =>
  import("./features/formation/FormationPlayer").then((module) => ({ default: module.FormationPlayer }))
);

function LazyScreen({ children }: { children: ReactNode }) {
  return <Suspense fallback={<main className="loading-state"><div className="brand-mark pulse">B</div><p>Preparando o conteúdo…</p></main>}>{children}</Suspense>;
}

class ErrorBoundary extends Component<{ children: ReactNode }, { error?: Error }> {
  state: { error?: Error } = {};
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Bibliolingo render error", error, info);
  }
  render() {
    if (this.state.error) {
      return (
        <main className="center-state">
          <div className="brand-mark">B</div>
          <h1>Algo não saiu como esperado</h1>
          <p>Seu progresso salvo continua seguro. Recarregue para tentar novamente.</p>
          <button className="primary-button" onClick={() => window.location.reload()}>Recarregar</button>
        </main>
      );
    }
    return this.props.children;
  }
}

function NotFound() {
  const navigate = useNavigate();
  return (
    <main className="center-state">
      <div className="brand-mark">?</div>
      <h1>Página não encontrada</h1>
      <p>O caminho informado não existe nesta versão.</p>
      <button className="primary-button" onClick={() => navigate("/")}>Ir para a jornada</button>
    </main>
  );
}

function Application() {
  const { state, ready, storageError } = useApp();
  if (!ready) {
    return <main className="loading-state"><div className="brand-mark pulse">B</div><p>Preparando sua jornada…</p></main>;
  }
  if (!state.profile.onboarded) return <Onboarding />;

  return (
    <>
      {storageError && <div className="storage-banner" role="alert">{storageError}</div>}
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<Home />} />
          <Route path="bible" element={<LazyScreen><Bible /></LazyScreen>} />
          <Route path="study" element={<LazyScreen><Study /></LazyScreen>} />
          <Route path="plans" element={<LazyScreen><Plans /></LazyScreen>} />
          <Route path="missions" element={<LazyScreen><Missions /></LazyScreen>} />
          <Route path="learning" element={<LazyScreen><LearningDashboard /></LazyScreen>} />
          <Route path="achievements" element={<LazyScreen><Achievements /></LazyScreen>} />
          <Route path="profile" element={<LazyScreen><Profile /></LazyScreen>} />
          <Route path="lumi-store" element={<LumiStore />} />
          <Route path="notifications" element={<LazyScreen><NotificationSettings /></LazyScreen>} />
          <Route path="phase4-preview" element={<LazyScreen><Phase4Preview /></LazyScreen>} />
          <Route path="account" element={<LazyScreen><Account /></LazyScreen>} />
          <Route path="formation" element={<FormationAccessGate><LazyScreen><FormationHub /></LazyScreen></FormationAccessGate>} />
          <Route path="deepen" element={<LazyScreen><DeepenHub /></LazyScreen>} />
          <Route path="greek" element={<LazyScreen><GreekHub /></LazyScreen>} />
          <Route path="greek/dictionary" element={<LazyScreen><GreekDictionary /></LazyScreen>} />
        </Route>
        <Route path="lesson/:activityId" element={<LessonPlayer />} />
        <Route path="formation/activity/:activityId" element={<FormationAccessGate><LazyScreen><FormationPlayer /></LazyScreen></FormationAccessGate>} />
        <Route path="greek/activity/:activityId" element={<LazyScreen><GreekPlayer /></LazyScreen>} />
        <Route path="deepen/activity/:activityId" element={<LazyScreen><DeepenPlayer /></LazyScreen>} />
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <AuthProvider>
          <LumiProvider>
          <AppProvider>
            <Application />
          </AppProvider>
          </LumiProvider>
        </AuthProvider>
      </HashRouter>
    </ErrorBoundary>
  );
}