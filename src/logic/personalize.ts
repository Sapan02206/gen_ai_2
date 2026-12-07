import type { PersonalConfig } from "../config/personalization";

/** Replaces {name}, {nickname}, {him} and {signoff} with the values from the config. */
export function personalize(text: string, cfg: PersonalConfig): string {
  const name = cfg.herName.trim();
  const him = cfg.hisName.trim();
  const nick = cfg.nickname.trim();
  return text
    .replace(/\{nickname\}/g, nick || "you")
    .replace(/\{name\}/g, name || "you")
    .replace(/\{him\}/g, him || "me")
    .replace(/\{signoff\}/g, `— ${him || "Me"}`);
}
