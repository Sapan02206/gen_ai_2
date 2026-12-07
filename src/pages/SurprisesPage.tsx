import { SurpriseGenerator } from "../components/SurpriseGenerator";
import type { Route } from "../types";

export function SurprisesPage({ onNavigate }: { onNavigate: (route: Route, param?: string) => void }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading text-[2.2rem] sm:text-5xl">Little surprises.</h1>
        <p className="mt-3 max-w-prose text-muted">Small things to open when you need a lift. Each one gives you something back.</p>
      </div>
      <SurpriseGenerator onNavigate={onNavigate} />
    </div>
  );
}
