import type { Story, TimeTag, VisualStyle } from "../../types";

/** Stamps out stories with stable ids like "dy-07". */
export function maker(prefix: string, style: VisualStyle, times: TimeTag[], special = false) {
  return (
    n: number,
    feeling: string,
    title: string,
    pages: string[],
    closing: string,
    opts: { style?: VisualStyle } = {},
  ): Story => ({
    id: `${prefix}-${String(n).padStart(2, "0")}`,
    feeling,
    title,
    pages,
    closing,
    style: opts.style ?? style,
    times,
    special,
  });
}
