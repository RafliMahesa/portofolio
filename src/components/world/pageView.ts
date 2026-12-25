import { lerp, smooth } from "./math";

const SECTIONS = ["experience", "projects", "skills", "contact"];

/** A text edge so far left that nothing is ever hidden. */
export const NO_TEXT = -1e4;

/** From this width the planet stands beside the text. Below it, every section opens with its own view of the planet. */
export const isWide = () => matchMedia("(min-width: 900px)").matches;

/** Wide screens: reads where the reader is on the page. spots are the ids of single entries, such as one project. */
export function createPageReader(spots: string[]) {
  const sections = SECTIONS.map((id) => document.getElementById(id));
  const entries = spots.map((id) => ({ id, element: document.getElementById(id) }));

  return function read() {
    const view = innerHeight;
    const section = sections.reduce((sum, el) => sum + (el ? smooth(view * 0.85, view * 0.4, el.getBoundingClientRect().top) : 0), 0);
    const reading = entries.find(({ element }) => {
      const box = element?.getBoundingClientRect();
      return box && box.top < view * 0.5 && box.bottom > view * 0.5;
    });
    return { section, focused: reading?.id ?? "", veil: smooth(0.1, 0.9, section) };
  };
}

/** Wide screens: size and place of the planet in pixels, and how far the camera looks down on it. */
export function frameFor(section: number, width: number, height: number, zoom: number) {
  const near = smooth(0, 1, section);
  const mix = (hero: number, station: number) => lerp(hero, station, near);
  const page = document.querySelector<HTMLElement>(".page");
  const left = page?.offsetLeft ?? 0;
  const tilt = mix(0.05, 0.27);
  // Zoom is for the hero. It eases back to normal on the way to the first section.
  const grown = mix(zoom, 1);

  const textEnd = left + (page?.offsetWidth ?? 0);
  // Narrow windows give the text a larger share, so the planet moves over.
  const tight = 1 - smooth(1100, 1300, width);
  return {
    radius: mix(Math.min(height * 0.225, width * lerp(0.135, 0.125, tight)), Math.min(height * 0.39, width * lerp(0.25, 0.22, tight))) * grown,
    x: width * mix(lerp(0.81, 0.85, tight) - (zoom - 1) * 0.06, lerp(0.77, 0.86, tight)),
    y: height * mix(0.53, 0.74),
    tilt,
    textEdge: mix(width * 0.71, textEnd),
  };
}

/** The middle of the area next to the sidebar. */
export const middleOfPage = (width: number) => ((document.querySelector<HTMLElement>(".page")?.offsetLeft ?? 0) + width) / 2;
