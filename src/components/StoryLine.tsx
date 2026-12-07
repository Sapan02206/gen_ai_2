import { motion } from "framer-motion";

interface Props {
  text: string;
  /** Show everything at once (reduced motion). */
  instant: boolean;
  /** 1 = normal, bigger = slower and softer (used at midnight). */
  slow?: number;
  className?: string;
}

/** A line of story that fades in word by word. */
export function StoryLine({ text, instant, slow = 1, className }: Props) {
  const words = text.split(" ");
  return (
    <p className={className ?? "heading text-[1.55rem] leading-[1.5] text-white sm:text-[1.8rem]"} style={{ fontWeight: 400 }}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          initial={instant ? false : { opacity: 0, y: 6, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: instant ? 0 : i * 0.07 * slow, duration: 0.55 * slow }}
        >
          {w + (i < words.length - 1 ? " " : "")}
        </motion.span>
      ))}
    </p>
  );
}
