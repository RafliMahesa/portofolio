import { Quaternion } from "three";

/** One view of the planet in the page. Section 0 is the hero, then one for every station. */
export type GapView = {
  section: number;
  gap: HTMLElement;
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
  /** How the reader turned the planet in this view. */
  free: Quaternion;
};

export function findGapViews(): GapView[] {
  return [...document.querySelectorAll<HTMLElement>(".sky-gap")].flatMap((gap, section) => {
    const canvas = gap.querySelector("canvas");
    const context = canvas?.getContext("2d");
    return canvas && context ? [{ section, gap, canvas, context, free: new Quaternion() }] : [];
  });
}

/** How much of a gap is on screen, from 0 to 1. */
export function shareOnScreen({ gap }: GapView) {
  const { top, bottom, height } = gap.getBoundingClientRect();
  return height ? Math.max(Math.min(bottom, innerHeight) - Math.max(top, 0), 0) / height : 0;
}

export function isOnScreen({ canvas }: GapView) {
  const { top, bottom, height } = canvas.getBoundingClientRect();
  return height > 0 && bottom > 0 && top < innerHeight;
}

/** Size and place of the planet within the canvas of a view. The canvas is larger than the gap, so nothing is cut off. */
export function frameInGap({ section, gap, canvas }: GapView, zoom: number) {
  const [outer, inner] = [canvas.getBoundingClientRect(), gap.getBoundingClientRect()];
  const isHero = section === 0;
  return {
    width: outer.width,
    height: outer.height,
    radius: isHero ? Math.min(outer.width * 0.33, inner.height * 0.34) * zoom : Math.min(outer.width * 0.36, inner.height * 0.35),
    x: outer.width / 2,
    y: inner.top - outer.top + inner.height * (isHero ? 0.55 : 0.61),
    tilt: isHero ? 0.05 : 0.27,
  };
}
