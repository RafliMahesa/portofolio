import { MathUtils, Vector3 } from "three";

export const { clamp, lerp } = MathUtils;

export function smooth(from: number, to: number, x: number) {
  const t = clamp((x - from) / (to - from), 0, 1);
  return t * t * (3 - 2 * t);
}

export const easeOut = (t: number) => (t >= 1 ? 1 : 1 - 2 ** (-10 * Math.max(t, 0)));

/** Overshoots a little before it settles, for things that pop out of the ground. */
export function popOut(t: number) {
  const x = clamp(t, 0, 1) - 1;
  return 1 + 2.25 * x ** 3 + 1.25 * x ** 2;
}

/** Seeded, so the planet looks the same on every visit. */
export function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Unit direction from latitude and longitude in degrees. Longitude 0 faces the camera. */
export function direction(latitude: number, longitude: number) {
  const lat = MathUtils.degToRad(latitude);
  const lon = MathUtils.degToRad(longitude);
  return new Vector3(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon));
}
