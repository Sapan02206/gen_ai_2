import { useSyncExternalStore } from "react";
import type { JournalEntry } from "./types";
import { isPreview } from "./logic/clock";
import { createStore, readJSON, writeJSON } from "./logic/storage";

/**
 * Everything is stored in this browser's localStorage and nowhere else.
 * Preview mode (?at=…) uses a separate prefix so it never touches real history.
 */
export const store = createStore(isPreview() ? "ewia-preview:" : "ewia:");

export interface Persistent<T> {
  key: string;
  initial: T;
  get: () => T;
  set: (next: T | ((prev: T) => T)) => void;
  reset: () => void;
  subscribe: (listener: () => void) => () => void;
}

/** A tiny reactive localStorage-backed value, shared by every component that uses it. */
export function persistent<T>(key: string, initial: T, validate?: (v: unknown) => v is T): Persistent<T> {
  let cache: T | undefined;
  const listeners = new Set<() => void>();
  const get = (): T => {
    if (cache === undefined) cache = readJSON<T>(store, key, initial, validate);
    return cache;
  };
  const set: Persistent<T>["set"] = (next) => {
    const value = typeof next === "function" ? (next as (prev: T) => T)(get()) : next;
    cache = value;
    writeJSON(store, key, value);
    listeners.forEach((l) => l());
  };
  const reset = () => {
    cache = initial;
    store.removeItem(key);
    listeners.forEach((l) => l());
  };
  const subscribe = (l: () => void) => {
    listeners.add(l);
    return () => void listeners.delete(l);
  };
  return { key, initial, get, set, reset, subscribe };
}

export function usePersistent<T>(p: Persistent<T>): readonly [T, Persistent<T>["set"]] {
  const value = useSyncExternalStore(p.subscribe, p.get, p.get);
  return [value, p.set] as const;
}

const isArray = <T,>(v: unknown): v is T[] => Array.isArray(v);

export interface Settings {
  sound: boolean;
  privacyAck: boolean;
}
export interface Wish {
  ts: number;
  text: string;
}

export const journalStore = persistent<JournalEntry[]>("journal.v1", [], isArray);
export const settingsStore = persistent<Settings>(
  "settings.v1",
  { sound: false, privacyAck: false },
  (v): v is Settings => typeof v === "object" && v !== null && typeof (v as Settings).sound === "boolean",
);
export const gardenStore = persistent<string[]>("garden.v1", [], isArray);
export const wishStore = persistent<Wish[]>("wishes.v1", [], isArray);
export const challengeStore = persistent<number>("challenges.v1", 0, (v): v is number => typeof v === "number");
export const openedLettersStore = persistent<string[]>("letters-opened.v1", [], isArray);

export function newId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Everything the site has stored on this device. Used by "Erase everything". */
export function eraseAll(): void {
  [journalStore, settingsStore, gardenStore, wishStore, challengeStore, openedLettersStore].forEach((p) => p.reset());
  store.removeItem("rotation.v1");
}

export function addJournalEntry(entry: Omit<JournalEntry, "id" | "ts">): void {
  journalStore.set((prev) => [{ ...entry, id: newId(), ts: Date.now() }, ...prev].slice(0, 500));
}
