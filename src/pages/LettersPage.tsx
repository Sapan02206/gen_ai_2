import { motion } from "framer-motion";
import { useCallback, useMemo } from "react";
import { LoveLetter } from "../components/LoveLetter";
import { personalization } from "../config/personalization";
import { letters as builtIn } from "../data/letters";
import { openedLettersStore, usePersistent } from "../state";
import type { Letter } from "../types";

interface Props {
  openId?: string;
}

export function LettersPage({ openId }: Props) {
  const [opened, setOpened] = usePersistent(openedLettersStore);

  const all: Letter[] = useMemo(
    () => [
      ...builtIn,
      ...personalization.customLetters.map<Letter>((c) => ({
        id: `custom-${c.id}`,
        occasion: c.occasion,
        title: c.title,
        body: c.body,
        accent: "blush",
        custom: true,
      })),
    ],
    [],
  );

  const markOpened = useCallback(
    (id: string) => setOpened((prev) => (prev.includes(id) ? prev : [...prev, id])),
    [setOpened],
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="heading text-[2.2rem] sm:text-5xl">Open when…</h1>
        <p className="mt-3 max-w-prose text-muted">
          Letters for different moments. Pick the one that sounds like right now. They’ll keep, and you can read them as many times as you
          like.
        </p>
      </div>
      <ul className="space-y-3">
        {all.map((l, i) => (
          <motion.li key={l.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.4 }}>
            <LoveLetter letter={l} opened={opened.includes(l.id)} autoOpen={openId === l.id} onOpened={markOpened} />
          </motion.li>
        ))}
      </ul>
      <p className="text-center text-xs text-muted">
        {opened.filter((id) => all.some((l) => l.id === id)).length} of {all.length} opened
      </p>
    </div>
  );
}
