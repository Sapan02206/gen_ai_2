import { settingsStore, usePersistent } from "./state";

export type SoundKind = "reveal" | "open" | "bloom" | "soft";

/**
 * Optional soft sound effects, synthesised with the Web Audio API (no audio files
 * to download). Off by default; nothing plays until she turns it on, and the
 * first sound only ever follows a tap, which is what browsers require.
 */
let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

const NOTES: Record<SoundKind, { freq: number; at: number; len: number; vol: number }[]> = {
  reveal: [
    { freq: 523.25, at: 0, len: 1.4, vol: 0.05 },
    { freq: 659.25, at: 0.12, len: 1.4, vol: 0.04 },
    { freq: 783.99, at: 0.24, len: 1.6, vol: 0.035 },
  ],
  open: [
    { freq: 392, at: 0, len: 1.2, vol: 0.05 },
    { freq: 587.33, at: 0.18, len: 1.5, vol: 0.04 },
  ],
  bloom: [
    { freq: 659.25, at: 0, len: 1.0, vol: 0.045 },
    { freq: 880, at: 0.14, len: 1.2, vol: 0.035 },
  ],
  soft: [{ freq: 440, at: 0, len: 0.9, vol: 0.035 }],
};

export function playSound(kind: SoundKind): void {
  if (!settingsStore.get().sound) return;
  const c = audio();
  if (!c) return;
  const t0 = c.currentTime;
  for (const n of NOTES[kind]) {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.value = n.freq;
    gain.gain.setValueAtTime(0.0001, t0 + n.at);
    gain.gain.exponentialRampToValueAtTime(n.vol, t0 + n.at + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + n.at + n.len);
    osc.connect(gain).connect(c.destination);
    osc.start(t0 + n.at);
    osc.stop(t0 + n.at + n.len + 0.05);
  }
}

export function useSound() {
  const [settings, setSettings] = usePersistent(settingsStore);
  return {
    enabled: settings.sound,
    toggle: () => {
      const next = !settings.sound;
      setSettings({ ...settings, sound: next });
      if (next) {
        // Play a confirmation so she knows it's on (this tap also unlocks audio).
        setTimeout(() => playSound("soft"), 30);
      }
    },
  };
}
