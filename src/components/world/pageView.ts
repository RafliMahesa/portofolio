import { clamp, lerp, smooth } from "./math";

const SECTIONS = ["experience", "projects", "skills", "contact"];

/** A text edge so far left that nothing is ever hidden. */
export const NO_TEXT = -1e4;

/** From this width the planet stands beside the text. Below it, the planet sits in a gap at the top of each section. */
export const isWide = () => matchMedia("(min-width: 900px)").matches;

/** Reads where the reader is on the page. spots are the ids of single entries, such as one project. */
export function createPageReader(spots: string[]) {
  const sections = SECTIONS.map((id) => document.getElementById(id));
  const entries = spots.map((id) => ({ id, element: document.getElementById(id) }));
  const gaps = [...document.querySelectorAll<HTMLElement>(".sky-gap")];

  return function read() {
    const view = innerHeight;
    const wide = isWide();
    // In a gap the planet comes into view with the section, so it has to be turned by then.
    const [from, to] = wide ? [0.85, 0.4] : [0.97, 0.78];
    const section = sections.reduce((sum, el) => sum + (el ? smooth(view * from, view * to, el.getBoundingClientRect().top) : 0), 0);
    const reading = entries.find(({ element }) => {
      const box = element?.getBoundingClientRect();
      return box && box.top < view * 0.5 && box.bottom > view * 0.5;
    });
    const focused = reading?.id ?? "";
    const rest = view * 0.36;
    if (wide) return { section, focused, veil: smooth(0.1, 0.9, section), gapY: rest };

    // The planet scrolls along with the gap that shows most, and waits behind the text once the gap is gone.
    const [open, middle] = gaps
      .map((gap) => gap.getBoundingClientRect())
      .map(({ top, bottom, height }): [number, number] => [clamp((Math.min(bottom, view) - Math.max(top, 0)) / height, 0, 1), (top + bottom) / 2])
      .reduce((best, gap) => (gap[0] > best[0] ? gap : best), [0, rest]);
    return { section, focused, veil: 1 - smooth(0.2, 0.55, open), gapY: lerp(rest, middle, smooth(0, 0.35, open)) };
  };
}

/** Size and place of the planet in pixels, and how far the camera looks down on it. */
export function frameFor(section: number, width: number, height: number, gapY: number, zoom: number) {
  const near = smooth(0, 1, section);
  const mix = (hero: number, station: number) => lerp(hero, station, near);
  const page = document.querySelector<HTMLElement>(".page");
  const left = page?.offsetLeft ?? 0;
  const middle = (left + width) / 2;
  const tilt = mix(0.05, 0.27);
  // Zoom is for the hero. It eases back to normal on the way to the first section.
  const grown = mix(zoom, 1);

  if (!isWide()) {
    const radius = mix(Math.min(width * 0.33, height * 0.15), Math.min(width * 0.36, height * 0.14)) * grown;
    return { radius, middle, x: middle, y: gapY + height * mix(0.02, 0.045), tilt, textEdge: NO_TEXT };
  }
  const textEnd = left + (page?.offsetWidth ?? 0);
  // Narrow windows give the text a larger share, so the planet moves over.
  const tight = 1 - smooth(1100, 1300, width);
  return {
    radius: mix(Math.min(height * 0.225, width * lerp(0.135, 0.125, tight)), Math.min(height * 0.39, width * lerp(0.25, 0.22, tight))) * grown,
    middle,
    x: width * mix(lerp(0.81, 0.85, tight) - (zoom - 1) * 0.06, lerp(0.77, 0.86, tight)),
    y: height * mix(0.53, 0.74),
    tilt,
    textEdge: mix(width * 0.71, textEnd),
  };
}
