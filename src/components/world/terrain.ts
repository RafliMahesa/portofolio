import { BufferAttribute, CatmullRomCurve3, MathUtils, Matrix4, SphereGeometry, Vector3 } from "three";
import { direction, smooth } from "./math";

export const RADIUS = 2;

/** Where each section lives on the planet, in page order: Experience, Projects, Skills, Contact. */
export const stations = [direction(24, 0), direction(4, 88), direction(20, 178), direction(-2, 262)];
export const monument = direction(66, 18);

const RAIL_POINTS = 260;
const railway = new CatmullRomCurve3(
  [[4, 0], [16, 40], [-18, 84], [-2, 130], [-2, 176], [18, 222], [-24, 262], [-18, 316]].map(([lat, lon]) => direction(lat, lon)),
  true,
  "centripetal",
)
  .getSpacedPoints(RAIL_POINTS)
  .map((point) => point.normalize());

const nearRail = (d: Vector3) => railway.reduce((best, point) => Math.max(best, point.dot(d)), -1);
const nearStation = (d: Vector3) => Math.max(monument.dot(d), ...stations.map((station) => station.dot(d)));

const noise = ({ x, y, z }: Vector3) =>
  Math.sin(x * 3.9 + 1.3) * Math.cos(y * 4.4 - 0.4) +
  Math.sin(z * 4.9 + x * 2.6) * 0.75 +
  Math.sin(y * 9 + z * 7) * 0.22 +
  Math.sin(x * 15 - y * 13) * 0.1;

/** Height above sea level. Stations and rails always get flat, dry ground. */
export function heightAt(d: Vector3) {
  const wild = noise(d);
  const rail = nearRail(d);
  const station = nearStation(d);
  const land = Math.max(smooth(-0.02, 0.12, wild), smooth(0.972, 0.982, rail), smooth(0.9, 0.92, station));
  const hill = smooth(0.7, 1.5, wild) * (1 - smooth(0.95, 0.975, rail)) * (1 - smooth(0.84, 0.9, station));
  return -0.05 + land * 0.075 + hill * 0.15;
}

/** How light or dark a patch of ground is, so the grass is not one flat color. */
export const shadeAt = ({ x, y, z }: Vector3) => Math.sin(x * 7 + z * 5) * Math.cos(y * 8 - x * 3) * 0.5 + Math.sin(x * 17 - y * 13 + z * 19) * 0.25;

const isOpenSea = (d: Vector3) => heightAt(d) < -0.045;

/** The point on the rails closest to a spot, as a share of the full loop. */
export const railShareNear = (spot: Vector3) => railway.reduce((best, point, i) => (point.dot(spot) > railway[best].dot(spot) ? i : best), 0) / RAIL_POINTS;

/** Middles of the widest stretches of water, far enough apart to give each its own boat. */
export function findSeas(count: number, room: number) {
  const seas: Vector3[] = [];
  const tries = 900;
  for (let i = 0; i < tries && seas.length < count; i++) {
    const latitude = MathUtils.radToDeg(Math.asin(1 - (2 * (i + 0.5)) / tries));
    const spot = direction(latitude, i * 137.508);
    const shoreIsFar = Array.from({ length: 10 }, (_, k) => (k * Math.PI) / 5).every((angle) => isOpenSea(around(spot, room, angle)));
    if (isOpenSea(spot) && shoreIsFar && seas.every((sea) => sea.dot(spot) < 0.6)) seas.push(spot);
  }
  return seas;
}

/** A spot at an angular distance from another one, in the given direction. */
export function around(spot: Vector3, distance: number, angle: number) {
  const south = new Vector3(0, -1, 0).addScaledVector(spot, spot.y).normalize();
  const east = new Vector3().crossVectors(spot, south);
  return spot
    .clone()
    .multiplyScalar(Math.cos(distance))
    .addScaledVector(east, Math.sin(distance) * Math.cos(angle))
    .addScaledVector(south, Math.sin(distance) * Math.sin(angle));
}

/** The tops of the hills, highest first, with some distance between them. */
export function findPeaks(count: number) {
  const tries = 1600;
  const hills = Array.from({ length: tries }, (_, i) => direction(MathUtils.radToDeg(Math.asin(1 - (2 * (i + 0.5)) / tries)), i * 137.508))
    .map((spot) => ({ spot, height: heightAt(spot) }))
    .filter(({ height }) => height > 0.1)
    .sort((a, b) => b.height - a.height);
  const peaks: Vector3[] = [];
  for (const { spot } of hills) if (peaks.length < count && peaks.every((peak) => peak.dot(spot) < 0.965)) peaks.push(spot);
  return peaks;
}

/** Dry spots away from buildings, rails and hilltops. */
export function canGrowTree(d: Vector3) {
  const wild = noise(d);
  return wild > 0.2 && wild < 1.15 && nearRail(d) < 0.986 && nearStation(d) < 0.93;
}

export function createGround() {
  const columns = 220;
  const rows = 140;
  const geometry = new SphereGeometry(RADIUS, columns, rows);
  const { position, normal } = geometry.attributes;
  const heights = new Float32Array(position.count);
  const shades = new Float32Array(position.count);
  const point = new Vector3();

  for (let i = 0; i < position.count; i++) {
    point.fromBufferAttribute(position, i).normalize();
    heights[i] = heightAt(point);
    shades[i] = shadeAt(point);
    point.multiplyScalar(RADIUS + heights[i]);
    position.setXYZ(i, point.x, point.y, point.z);
  }
  geometry.computeVertexNormals();

  // The first and last column are the same place. Sharing one normal hides the seam between them.
  const other = new Vector3();
  for (let row = 0; row <= rows; row++) {
    const first = row * (columns + 1);
    const last = first + columns;
    point.fromBufferAttribute(normal, first).add(other.fromBufferAttribute(normal, last)).normalize();
    normal.setXYZ(first, point.x, point.y, point.z);
    normal.setXYZ(last, point.x, point.y, point.z);
  }

  geometry.setAttribute("color", new BufferAttribute(new Float32Array(position.count * 3), 3));
  return { geometry, heights, shades };
}

/** Position and heading on the rails. The distance is a share of the full loop. */
export function railFrame(distance: number, out: Matrix4) {
  const exact = (((distance % 1) + 1) % 1) * RAIL_POINTS;
  const i = Math.floor(exact) % RAIL_POINTS;
  const at = (offset: number) => railway[(i + offset + RAIL_POINTS) % RAIL_POINTS];
  const up = at(0).clone().lerp(at(1), exact % 1).normalize();
  const forward = at(2).clone().sub(at(-1));
  forward.addScaledVector(up, -forward.dot(up)).normalize();
  const side = new Vector3().crossVectors(up, forward);
  return out.makeBasis(side, up, forward).setPosition(up.multiplyScalar(RADIUS + 0.024));
}

export function railCurve(side: -1 | 1) {
  const frame = new Matrix4();
  const points = railway.slice(0, -1).map((_, i) => new Vector3(side * 0.042, 0.006, 0).applyMatrix4(railFrame(i / RAIL_POINTS, frame)));
  return new CatmullRomCurve3(points, true);
}

/** Length of the loop in planet units. */
export const RAIL_LENGTH = railway.reduce((sum, point, i) => sum + point.distanceTo(railway[Math.max(i - 1, 0)]), 0) * RADIUS;
export const RAIL_TIES = RAIL_POINTS;
