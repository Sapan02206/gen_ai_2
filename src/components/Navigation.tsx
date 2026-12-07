import { Home, Mail, Sparkles, Star, Wind, type LucideIcon } from "lucide-react";
import type { Route } from "../types";

interface Item {
  route: Route;
  label: string;
  Icon: LucideIcon;
}

const ITEMS: Item[] = [
  { route: "home", label: "Home", Icon: Home },
  { route: "story", label: "Our story", Icon: Star },
  { route: "slow", label: "Slow down", Icon: Wind },
  { route: "letters", label: "Letters", Icon: Mail },
  { route: "surprises", label: "Surprises", Icon: Sparkles },
];

interface Props {
  route: Route;
  onNavigate: (route: Route) => void;
}

/** Bottom tab bar on phones, a centred pill under the header on larger screens. */
export function Navigation({ route, onNavigate }: Props) {
  return (
    <nav
      aria-label="Main"
      className="surface fixed inset-x-3 z-40 mx-auto max-w-md rounded-full p-1.5 md:static md:mt-3 md:max-w-xl"
      style={{ bottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <ul className="flex items-stretch justify-between gap-1">
        {ITEMS.map(({ route: r, label, Icon }) => {
          const active = r === route;
          return (
            <li key={r} className="flex-1">
              <button
                type="button"
                onClick={() => onNavigate(r)}
                aria-current={active ? "page" : undefined}
                className="flex min-h-[52px] w-full flex-col items-center justify-center gap-0.5 rounded-full px-1 text-[0.68rem] font-medium transition-colors md:flex-row md:gap-2 md:text-sm"
                style={{
                  background: active ? "var(--btn-bg)" : "transparent",
                  color: active ? "var(--btn-fg)" : "var(--muted)",
                }}
              >
                <Icon size={19} aria-hidden="true" />
                <span>{label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
