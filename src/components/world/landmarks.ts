import {
  BoxGeometry, CylinderGeometry, ExtrudeGeometry, Group, Matrix4, Mesh, MeshBasicMaterial, Path, PlaneGeometry, Shape,
  SphereGeometry, SRGBColorSpace, TextureLoader, TorusGeometry, Vector3, type BufferGeometry, type Material, type Texture,
} from "three";
import type { Materials } from "./materials";
import { plaqueTexture } from "./plaque";
import type { Solid } from "./walker";
import { RADIUS, heightAt, monument, stations } from "./terrain";

/** A named spot on the page. Its landmark leads to the element with this id. */
export type Place = { id: string; label: string; note: string; image?: string; logo?: { src: string; tile?: boolean } };
export type Places = {
  offices: Place[];
  screens: Place[];
  skills: Place;
  contact: Place;
  home: Place;
  /** Where the train stops, in the order of the stations. */
  stops: Place[];
};

/** One clickable object. bornAt is when it pops out of the ground, turn is how far the planet leans to face it. */
export type Landmark = {
  object: Group;
  place: Place;
  bornAt: number;
  turn: number;
  /** Where it stands on the planet, and how much room it takes up there. */
  spot: Vector3;
  reach: number;
};

const SCALE = 1.4;
/** Buildings reach this far below the surface, because the ground curves away under their edges. */
const FOUNDATION = 0.12;

function mesh(geometry: BufferGeometry, material: Material, x = 0, y = 0, z = 0) {
  const object = new Mesh(geometry, material);
  object.position.set(x, y, z);
  object.castShadow = object.receiveShadow = true;
  return object;
}

const box = (w: number, h: number, d: number, material: Material, x = 0, y = 0, z = 0) => mesh(new BoxGeometry(w, h, d), material, x, y, z);
const cylinder = (top: number, bottom: number, h: number, material: Material, x = 0, y = 0, z = 0, sides = 28) =>
  mesh(new CylinderGeometry(top, bottom, h, sides), material, x, y, z);

/** A flat picture on two or four sides of a box of the given size. */
function pictures(map: Texture, sides: 2 | 4, width: number, height: number, depth: number, y: number) {
  const material = new MeshBasicMaterial({ map });
  return Array.from({ length: sides }, (_, i) => {
    const picture = new Mesh(new PlaneGeometry(width, height), material);
    const angle = (i * Math.PI * 2) / sides;
    picture.position.set(Math.sin(angle) * (depth / 2 + 0.001), y, Math.cos(angle) * (depth / 2 + 0.001));
    picture.rotation.y = angle;
    return picture;
  });
}

/** How far the ground has dropped at a distance from the middle of a group. */
const drop = (x: number, z: number) => ((x * x + z * z) * SCALE) / (2 * RADIUS);

/** The logo outline with its counter as a hole. Same proportions as LogoMark. */
function letterGeometry() {
  const outline = new Shape();
  outline.moveTo(-0.933, -1).lineTo(-0.933, 1.2).lineTo(0.167, 1.2);
  outline.absarc(0.167, 0.433, 0.767, Math.PI / 2, -1.135, true);
  outline.lineTo(0.928, -0.882).lineTo(0.606, -1.118).lineTo(0.032, -0.333).lineTo(-0.533, -0.333).lineTo(-0.533, -1).closePath();
  const counter = new Path();
  counter.moveTo(-0.533, 0.067).lineTo(0.167, 0.067);
  counter.absarc(0.167, 0.433, 0.367, -Math.PI / 2, Math.PI / 2, false);
  counter.lineTo(-0.533, 0.8).closePath();
  outline.holes.push(counter);

  const bevel = 0.05;
  return new ExtrudeGeometry(outline, {
    depth: 0.5, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 32,
  }).translate(0, 0, -0.25);
}

function office(materials: Materials, { label, logo }: Place, wall: Material, width: number, height: number, antenna: boolean) {
  const group = new Group();
  group.add(box(width, height + FOUNDATION, width, wall, 0, (height - FOUNDATION) / 2));
  for (let y = 0.09; y < height - 0.05; y += 0.085) {
    group.add(box(width + 0.006, 0.036, width * 0.78, materials.window, 0, y), box(width * 0.78, 0.036, width + 0.006, materials.window, 0, y));
  }
  // The logo is on all four sides, and on top for the view from above.
  const [signWidth, signHeight] = [width * 1.2, 0.17];
  const signY = height + 0.02 + signHeight / 2;
  group.add(box(width * 0.8, 0.02, width * 0.8, materials.dark, 0, height + 0.01));
  // Dark edges keep a white sign visible against a white page.
  group.add(box(signWidth, signHeight + 0.016, signWidth, materials.dark, 0, signY));
  group.add(...pictures(plaqueTexture(signWidth / signHeight, label, logo), 4, signWidth - 0.012, signHeight, signWidth, signY));
  const roofSize = signWidth - 0.012;
  const roof = new Mesh(new PlaneGeometry(roofSize, roofSize), new MeshBasicMaterial({ map: plaqueTexture(1, label, logo) }));
  roof.position.y = signY + signHeight / 2 + 0.009;
  roof.rotation.x = -Math.PI / 2;
  group.add(roof);
  if (antenna) group.add(cylinder(0.005, 0.005, 0.16, materials.dark, signWidth * 0.42, signY + signHeight / 2 + 0.08, signWidth * -0.42));
  return group;
}

function screen(materials: Materials, { label, image }: Place, height: number) {
  const group = new Group();
  for (const x of [-0.1, 0.1]) group.add(cylinder(0.011, 0.011, height + FOUNDATION, materials.dark, x, (height - FOUNDATION) / 2, 0, 8));
  const depth = 0.025;
  group.add(box(0.4, 0.29, depth, materials.dark, 0, height + 0.12));
  if (image) {
    const map = new TextureLoader().load(image);
    map.colorSpace = SRGBColorSpace;
    map.anisotropy = 8;
    group.add(...pictures(map, 2, 0.376, 0.205, depth, height + 0.15));
  }
  group.add(...pictures(plaqueTexture(0.376 / 0.05, label), 2, 0.376, 0.05, depth, height + 0.013));
  return group;
}

/** A name board on two posts. */
function nameBoard(materials: Materials, label: string, x: number, z: number) {
  const group = new Group();
  const [width, height, depth] = [0.3, 0.1, 0.02];
  for (const side of [-0.1, 0.1]) group.add(cylinder(0.008, 0.008, 0.14 + FOUNDATION, materials.wood, side, (0.14 - FOUNDATION) / 2, 0, 8));
  group.add(box(width, height, depth, materials.dark, 0, 0.17), ...pictures(plaqueTexture(width / height, label), 2, width, height, depth, 0.17));
  group.position.set(x, -drop(x, z), z);
  return group;
}

const STACKS = [
  { x: -0.3, z: 0.02, disks: 3, color: "green" },
  { x: -0.1, z: -0.15, disks: 5, color: "blue" },
  { x: 0.12, z: 0.01, disks: 4, color: "wall" },
  { x: 0.33, z: -0.1, disks: 2, color: "yellow" },
] as const;

function databases(materials: Materials, { label }: Place) {
  const group = new Group();
  STACKS.forEach(({ x, z, disks, color: name }) => {
    const color = materials[name];
    const ground = -drop(x, z);
    group.add(cylinder(0.1, 0.1, FOUNDATION, color, x, ground - FOUNDATION / 2 + 0.01, z));
    for (let k = 0; k < disks; k++) {
      group.add(cylinder(0.1, 0.1, 0.085, color, x, ground + 0.05 + k * 0.105, z));
      group.add(cylinder(0.088, 0.088, 0.02, materials.dark, x, ground + 0.1025 + k * 0.105, z));
    }
  });
  group.add(nameBoard(materials, label, 0, 0.25));
  return group;
}

function radioMast(materials: Materials, { label }: Place) {
  const group = new Group();
  for (let i = 0; i < 3; i++) {
    const angle = (i * Math.PI * 2) / 3;
    const leg = cylinder(0.007, 0.01, 0.92, materials.roof, Math.cos(angle) * 0.058, 0.37, Math.sin(angle) * 0.058, 8);
    leg.rotation.set(Math.sin(angle) * -0.12, 0, Math.cos(angle) * 0.12);
    group.add(leg);
  }
  [0.16, 0.34, 0.52, 0.68].forEach((y, i) => group.add(cylinder(0.085 - i * 0.018, 0.09 - i * 0.018, 0.012, materials.wall, 0, y, 0, 3)));
  group.add(mesh(new SphereGeometry(0.032, 20, 14), materials.accent, 0, 0.86));
  const ground = -drop(0.24, 0.02);
  group.add(box(0.2, 0.13 + FOUNDATION, 0.16, materials.wall, 0.24, ground + (0.13 - FOUNDATION) / 2, 0.02), box(0.22, 0.02, 0.18, materials.roof, 0.24, ground + 0.14, 0.02));
  group.add(box(0.05, 0.08, 0.01, materials.window, 0.24, ground + 0.04, 0.101), nameBoard(materials, label, -0.27, 0.08));

  const signal = [0, 1, 2].map(() => {
    const ring = new Mesh(new TorusGeometry(1, 0.012, 6, 56), new MeshBasicMaterial({ transparent: true }));
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.86;
    group.add(ring);
    return ring;
  });
  return { group, signal };
}

function logoMonument(materials: Materials, { label }: Place) {
  const group = new Group();
  const letter = mesh(letterGeometry(), materials.mark, 0, 0.36);
  letter.scale.setScalar(0.24);
  const [width, height, depth] = [0.56, 0.08, 0.24];
  group.add(box(width, height + FOUNDATION, depth, materials.dark, 0, (height - FOUNDATION) / 2), letter);
  group.add(...pictures(plaqueTexture(width / height, label), 2, width, height, depth, height / 2));
  return group;
}

/** Stands a group on the surface: up is away from the planet, front faces south. */
function settle(group: Group, up: Vector3) {
  const front = new Vector3(0, -1, 0).addScaledVector(up, up.y).normalize();
  const side = new Vector3().crossVectors(up, front);
  group.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(side, up, front));
  group.position.copy(up).multiplyScalar(RADIUS + heightAt(up));
}

const OFFICE_SPOTS = [
  { x: 0, z: -0.08, width: 0.21, height: 0.8, wall: "sky" },
  { x: -0.32, z: 0.02, width: 0.18, height: 0.56, wall: "wall" },
  { x: 0.33, z: 0.04, width: 0.18, height: 0.44, wall: "yellow" },
] as const;

/** A part of a landmark to bump into and stand on, in the units of the landmark itself. */
type Block = { x?: number; z?: number; reach: number; top: number };
type AddOptions = { x?: number; z?: number; bornAt: number; reach: number; turn?: number; blocks: Block[] };

export function createLandmarks(materials: Materials, places: Places) {
  const { offices, screens } = places;
  const root = new Group();
  const landmarks: Landmark[] = [];
  const solids: Solid[] = [];

  /** Every object gets its own spot and its own upright, x and z being offsets from the middle of the station. */
  const add = (station: Vector3, object: Group, place: Place, options: AddOptions) => {
    const { x = 0, z = 0, bornAt, reach, turn = 0, blocks } = options;
    const south = new Vector3(0, -1, 0).addScaledVector(station, station.y).normalize();
    const east = new Vector3().crossVectors(station, south);
    const spot = station.clone().multiplyScalar(RADIUS).addScaledVector(east, x * SCALE).addScaledVector(south, z * SCALE).normalize();
    const base = new Group();
    settle(base, spot);
    base.scale.setScalar(SCALE);
    base.add(object);
    root.add(base);
    landmarks.push({ object, place, bornAt, turn, spot, reach: reach * SCALE });
    base.updateMatrixWorld(true);
    for (const block of blocks) {
      const middle = base.localToWorld(new Vector3(block.x ?? 0, 0, block.z ?? 0)).normalize();
      solids.push({ spot: middle, reach: block.reach * SCALE, top: heightAt(spot) + block.top * SCALE });
    }
  };

  const [experience, projects, skills, contact] = stations;
  offices.slice(0, OFFICE_SPOTS.length).forEach((place, i) => {
    const { x, z, width, height, wall } = OFFICE_SPOTS[i];
    add(experience, office(materials, place, materials[wall], width, height, i === 0), place, { x, z, bornAt: 1.1 + i * 0.1, reach: width * 0.7, turn: x * -0.25, blocks: [{ reach: width * 0.6, top: height + 0.2 }] });
  });

  screens.forEach((place, i) => {
    const angle = (i - (screens.length - 1) / 2) * 0.42;
    const height = i % 2 ? 0.44 : 0.2;
    const object = screen(materials, place, height);
    object.rotation.y = angle * -0.5;
    add(projects, object, place, { x: Math.sin(angle) * 0.82, z: 0.3 - Math.cos(angle) * 0.4, bornAt: 1.3 + i * 0.1, reach: 0.14, turn: angle * -0.25, blocks: [{ reach: 0.12, top: height + 0.265 }] });
  });

  const disks = STACKS.map(({ x, z, disks }) => ({ x, z, reach: 0.1, top: disks * 0.105 + 0.01 - drop(x, z) }));
  add(skills, databases(materials, places.skills), places.skills, { bornAt: 1.5, reach: 0.42, blocks: [...disks, { z: 0.25, reach: 0.09, top: 0.21 }] });
  const { group: mast, signal } = radioMast(materials, places.contact);
  add(contact, mast, places.contact, {
    bornAt: 1.7,
    reach: 0.2,
    blocks: [{ reach: 0.07, top: 0.89 }, { x: 0.24, z: 0.02, reach: 0.11, top: 0.13 }, { x: -0.27, z: 0.08, reach: 0.09, top: 0.19 }],
  });
  add(monument, logoMonument(materials, places.home), places.home, { bornAt: 0.8, reach: 0.27, blocks: [{ reach: 0.2, top: 0.08 }, { reach: 0.13, top: 0.65 }] });

  return { root, landmarks, solids, signal };
}
