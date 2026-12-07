import { motion } from "framer-motion";
import { Clock, Sparkles } from "lucide-react";
import { cooldownMinutes } from "../logic/schedule";
import { clockLabel, phaseOf } from "../logic/time";

interface Props {
  now: number;
  shownAt: number;
  nextAt: number;
  ready: boolean;
  onReveal: () => void;
}

function remaining(ms: number): string {
  const mins = Math.ceil(ms / 60_000);
  if (mins <= 1) return "less than a minute";
  if (mins < 60) return `${mins} minutes`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m === 0 ? `${h} hour` : `${h} hr ${m} min`;
}

/** Shows when the next experience arrives. All numbers come from timestamps, not counters. */
export function CooldownIndicator({ now, shownAt, nextAt, ready, onReveal }: Props) {
  if (ready) {
    return (
      <div role="status" className="flex justify-center">
        <button type="button" className="btn" onClick={onReveal}>
          <Sparkles size={18} aria-hidden="true" />{phaseOf(now) === "midnight" ? "Your midnight story is ready 🌙" : "A new story is ready. Open it"}
        </button>
      </div>
    );
  }

  const total = Math.max(1, nextAt - shownAt);
  const progress = Math.min(1, Math.max(0, (now - shownAt) / total));
  const cadence = cooldownMinutes(phaseOf(now));

  return (
    <div className="mx-auto w-full max-w-sm text-center">
      <p className="flex items-center justify-center gap-2 text-sm text-muted">
        <Clock size={15} aria-hidden="true" />
        <span>
          Next story in <strong className="font-semibold text-fg">{remaining(nextAt - now)}</strong> · around{" "}
          {clockLabel(nextAt)}
        </span>
      </p>
      <div
        className="mx-auto mt-3 h-1.5 w-full overflow-hidden rounded-full bg-accentsoft"
        role="progressbar"
        aria-label="Time until the next note"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: "var(--accent)" }}
          initial={false}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.8 }}
        />
      </div>
      <p className="mt-2 text-xs text-muted">A new one arrives every {cadence} minutes at this time of day.</p>
    </div>
  );
}
