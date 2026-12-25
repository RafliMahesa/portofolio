import { lerp, smooth } from "./math";

const SECTIONS = ["experience", "projects", "skills", "contact"];

/** A text edge so far left that nothing is ever hidden. */
export const NO_TEXT = -1e4;

/** From this width the planet stands beside the text. Below it, the text slides over the planet, with a gap at the top of each section. */
export const isWide = () => matchMedia("(min-width: 900px)").matches;

/** Reads where the reader is on the page. spots are the ids of single entries, such as one project. */
export function createPageReader(spots: string[]) {
  const sections = SECTIONS.map((id) => document.getElementById(id));
  const entries = spots.map((id) => ({ id, element: document.getElementById(id) }));

  return function read() {
    const view = innerHeight;
    const wide = isWide();
    // Small screens: the planet turns while the gap slides past it.
    const [from, to] = wide ? [0.85, 0.4] : [0.75, 0.3];
    const section = sections.reduce((sum, el) => sum + (el ? smooth(view * from, view * to, el.getBoundingClientRect().top) : 0), 0);
    const reading = entries.find(({ element }) => {
      const box = element?.getBoundingClientRect();
      return box && box.top < view * 0.5 && box.bottom > view * 0.5;
    });
    const focused = reading?.id ?? "";
    // On small screens the sections bring their own veil, which scrolls with the text.
    return { section, focused, veil: wide ? smooth(0.1, 0.9, section) : 0 };
  };
}

/** Size and place of the planet in pixels, and how far the camera looks down on it. */
export function frameFor(section: number, width: number, height: number, zoom: number) {
  const near = smooth(0, 1, section);
  const mix = (hero: number, station: number) => lerp(hero, station, near);
  const page = document.querySelector<HTMLElement>(".page");
  const left = page?.offsetLeft ?? 0;
  const middle = (left + width) / 2;
  const tilt = mix(0.05, 0.27);
  // Zoom is for the hero. It eases back to normal on the way to the first section.
  const grown = mix(zoom, 1);

  if (!isWide()) {
    // The place never depends on the scroll position, only on the section, so the planet cannot jump.
    const radius = mix(Math.min(width * 0.36, height * 0.17), Math.min(width * 0.36, height * 0.16)) * grown;
    return { radius, middle, x: middle, y: height * mix(0.4, 0.245), tilt, textEdge: NO_TEXT };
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
