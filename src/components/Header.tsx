import { Heart, Volume2, VolumeX } from "lucide-react";
import { siteCopy } from "../config/personalization";
import { useSound } from "../sound";
import { TimeGreeting } from "./TimeGreeting";

interface Props {
  now: number;
}

export function Header({ now }: Props) {
  const { enabled, toggle } = useSound();
  return (
    <header className="surface mx-auto flex w-full max-w-2xl items-center justify-between gap-3 px-5 py-3.5">
      <div className="flex min-w-0 items-center gap-3">
        <span
          className="anim inline-flex shrink-0"
          style={{ animationName: "heartbeat", ["--d" as string]: "2.8s" }}
          aria-hidden="true"
        >
          <Heart size={26} fill="#e98aa3" stroke="#e98aa3" />
        </span>
        <div className="min-w-0">
          <h1 className="heading truncate text-[1.45rem] sm:text-2xl">{siteCopy.title}.</h1>
          <TimeGreeting now={now} variant="header" />
        </div>
      </div>
      <button
        type="button"
        onClick={toggle}
        aria-pressed={enabled}
        aria-label={enabled ? "Turn sound off" : "Turn soft sounds on"}
        title={enabled ? "Sound on" : "Sound off"}
        className="btn btn-ghost !min-h-[44px] !px-3"
      >
        {enabled ? <Volume2 size={19} aria-hidden="true" /> : <VolumeX size={19} aria-hidden="true" />}
      </button>
    </header>
  );
}
