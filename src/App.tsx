import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Ambient } from "./components/Ambient";
import { Header } from "./components/Header";
import { Navigation } from "./components/Navigation";
import { useExperience, useHashRoute, useTheme } from "./hooks";
import { isPreview } from "./logic/clock";
import { HomePage } from "./pages/HomePage";
import { KeepsakesPage } from "./pages/KeepsakesPage";
import { LettersPage } from "./pages/LettersPage";
import { SlowPage } from "./pages/SlowPage";
import { StoryPage } from "./pages/StoryPage";
import { SurprisesPage } from "./pages/SurprisesPage";

export default function App() {
  const { route, param, go } = useHashRoute();
  const exp = useExperience();
  const { phase } = useTheme(exp.now);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = window.setTimeout(() => setLoading(false), 350);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <>
      <Ambient midnight={phase === "midnight"} />
      <div className="mx-auto flex min-h-screen max-w-2xl flex-col px-4 pb-32 pt-4 md:pb-12">
        <Header now={exp.now} />
        <Navigation route={route} onNavigate={(r) => go(r)} />
        {isPreview() && (
          <p className="mt-3 rounded-xl bg-accentsoft p-2 text-center text-xs text-muted">Preview mode: the clock is simulated and nothing here is saved to your real history.</p>
        )}
        <main className="mt-6 flex-1" id="main">
          {loading ? (
            <div className="space-y-4" role="status" aria-label="Loading">
              <div className="skeleton h-10 w-3/4" />
              <div className="skeleton h-64 w-full" />
              <div className="skeleton h-10 w-1/2" />
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div key={route} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
                {route === "home" && <HomePage exp={exp} phase={phase} onNavigate={go} />}
                {route === "slow" && <SlowPage section={param} onNavigate={go} />}
                {route === "letters" && <LettersPage openId={param} />}
                {route === "surprises" && <SurprisesPage onNavigate={go} />}
                {route === "keepsakes" && <KeepsakesPage />}
              </motion.div>
            </AnimatePresence>
          )}
        </main>
        <footer className="mt-10 text-center text-xs text-muted">
          Stored only in this browser. Made with care, for you.
        </footer>
      </div>
      {route === "story" && !loading && <StoryPage onNavigate={go} />}
    </>
  );
}
