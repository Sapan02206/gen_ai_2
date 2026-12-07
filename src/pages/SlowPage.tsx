import { ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import { BreathingExercise } from "../components/BreathingExercise";
import { GroundingExercise } from "../components/GroundingExercise";
import { JournalPad } from "../components/JournalPad";
import { WorrySorter } from "../components/WorrySorter";
import type { Route } from "../types";

interface Props {
  section?: string;
  onNavigate: (route: Route, param?: string) => void;
}

function Block({ id, title, intro, children }: { id: string; title: string; intro: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-4">
      <h2 id={`${id}-h`} className="heading mb-1 text-[1.8rem]">
        {title}
      </h2>
      <p className="mb-4 text-sm text-muted">{intro}</p>
      {children}
    </section>
  );
}

export function SlowPage({ section, onNavigate }: Props) {
  useEffect(() => {
    if (!section) return;
    const el = document.getElementById(section);
    if (el) window.setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
  }, [section]);

  return (
    <div className="space-y-10">
      <div>
        <button type="button" className="btn btn-ghost mb-4 !min-h-[40px] !text-sm" onClick={() => onNavigate("home")}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to home
        </button>
        <h1 className="heading text-[2.2rem] sm:text-5xl">Let’s slow those thoughts down.</h1>
        <p className="mt-3 max-w-prose text-muted">
          Whatever you’re feeling is allowed to be here. Nothing below is a test, and none of it needs to be done “right”. Use whichever part
          helps, and leave the rest.
        </p>
      </div>

      <Block id="breathe" title="Breathe with me" intro="Follow the circle. It grows as you breathe in and shrinks as you breathe out.">
        <BreathingExercise />
      </Block>

      <Block id="ground" title="5-4-3-2-1 grounding" intro="A way of coming back to the room you’re actually in, one sense at a time.">
        <GroundingExercise />
      </Block>

      <Block id="worry" title="What am I actually worried about?" intro="Sort what you know from what you’re guessing. Take your time with it.">
        <WorrySorter />
      </Block>

      <Block id="journal" title="A place to put it down" intro="A private notepad. It lives in your browser, nowhere else.">
        <JournalPad limit={3} onSeeAll={() => onNavigate("keepsakes")} />
      </Block>

      <div className="text-center">
        <button type="button" className="btn" onClick={() => onNavigate("home")}>
          <ArrowLeft size={17} aria-hidden="true" /> Return to the homepage
        </button>
      </div>
    </div>
  );
}
