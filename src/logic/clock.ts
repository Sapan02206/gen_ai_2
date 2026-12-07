import { dayKeys, kolkataToMs } from "./time";

/**
 * The app's clock. Normally this is just Date.now().
 *
 * For previewing the night and midnight looks without waiting for night, open
 * the site with  ?at=23:40  (India time, today) or  ?at=2026-12-06T00:15 .
 * The clock then keeps running from that moment, and preview mode uses its own
 * separate storage, so it never touches her real history.
 */
let offset = 0;
let preview = false;

function parseAt(value: string): number | null {
  const hm = /^(\d{1,2}):(\d{2})$/.exec(value);
  if (hm) {
    const h = Number(hm[1]);
    const m = Number(hm[2]);
    if (h > 23 || m > 59) return null;
    const { full } = dayKeys(Date.now());
    const [y, mo, d] = full.split("-").map(Number);
    return kolkataToMs(y, mo, d, h, m);
  }
  const iso = /^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})$/.exec(value);
  if (iso) return kolkataToMs(Number(iso[1]), Number(iso[2]), Number(iso[3]), Number(iso[4]), Number(iso[5]));
  return null;
}

if (typeof window !== "undefined") {
  const at = new URLSearchParams(window.location.search).get("at");
  if (at) {
    const target = parseAt(at);
    if (target !== null) {
      offset = target - Date.now();
      preview = true;
    }
  }
}

export const getNow = (): number => Date.now() + offset;
export const isPreview = (): boolean => preview;
