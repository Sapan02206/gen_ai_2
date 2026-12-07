export interface KV {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

/** In-memory fallback for private windows or blocked storage. */
export function memoryStore(): KV {
  const m = new Map<string, string>();
  return {
    getItem: (k) => (m.has(k) ? (m.get(k) as string) : null),
    setItem: (k, v) => void m.set(k, v),
    removeItem: (k) => void m.delete(k),
  };
}

/**
 * localStorage wrapper that never throws. If the browser refuses to store
 * anything (private mode, quota, disabled), it silently falls back to memory,
 * so the page keeps working for the visit.
 */
export function createStore(prefix: string): KV {
  const fallback = memoryStore();
  let ls: Storage | null = null;
  try {
    if (typeof window !== "undefined" && window.localStorage) {
      const probe = `${prefix}__probe`;
      window.localStorage.setItem(probe, "1");
      window.localStorage.removeItem(probe);
      ls = window.localStorage;
    }
  } catch {
    ls = null;
  }
  return {
    getItem(k) {
      try {
        return ls ? ls.getItem(prefix + k) : fallback.getItem(k);
      } catch {
        return fallback.getItem(k);
      }
    },
    setItem(k, v) {
      try {
        if (ls) ls.setItem(prefix + k, v);
        else fallback.setItem(k, v);
      } catch {
        fallback.setItem(k, v);
      }
    },
    removeItem(k) {
      try {
        if (ls) ls.removeItem(prefix + k);
        else fallback.removeItem(k);
      } catch {
        fallback.removeItem(k);
      }
    },
  };
}

export function readJSON<T>(kv: KV, key: string, fallback: T, validate?: (v: unknown) => v is T): T {
  try {
    const raw = kv.getItem(key);
    if (raw == null) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (validate && !validate(parsed)) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

export function writeJSON(kv: KV, key: string, value: unknown): void {
  try {
    kv.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore: the in-memory fallback has already been used */
  }
}
