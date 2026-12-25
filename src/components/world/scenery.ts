import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, ConeGeometry, CylinderGeometry, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Mesh, Quaternion,
  TubeGeometry, Vector3, type Material,
} from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import type { Materials } from "./materials";
import { createRandom, direction, popOut, smooth } from "./math";
import { RADIUS, RAIL_TIES, around, canGrowTree, findPeaks, findSeas, heightAt, railCurve, railFrame } from "./terrain";

const UP = new Vector3(0, 1, 0);
const TREES = 150;
const TREES_GROWN_AT = 3.2;
// Mostly greens, with a blossom here and there.
const LEAVES = ["#4f9e45", "#6bb54f", "#3c8747", "#8abf4d", "#4f9e45", "#5fae5a", "#f0a3b5"];

/** Gives a whole geometry one color, so parts with different colors can be merged into one mesh. */
function tint(geometry: BufferGeometry, color: string) {
  const { r, g, b } = new Color(color);
  const { count } = geometry.attributes.position;
  return geometry.setAttribute("color", new BufferAttribute(new Float32Array(Array.from({ length: count }, () => [r, g, b]).flat()), 3));
}

/** A peak to climb: a cone with its foot reaching this far from the middle. */
export type Mountain = { spot: Vector3; reach: number; height: number };

const MOUNTAINS = 8;
const SIDES = 7;

/** Rocky peaks with a snow cap, one big and two small on every hill. */
export function createMountains({ rock, snow }: Materials) {
  const random = createRandom(23);
  const root = new Group();
  const mountains: Mountain[] = [];
  for (const [i, peak] of findPeaks(MOUNTAINS).entries()) {
    const turn = random() * Math.PI * 2;
    const spots = [
      { spot: peak, reach: 0.2 + random() * 0.05, height: 0.3 + random() * 0.12 },
      { spot: around(peak, 0.075, turn), reach: 0.13, height: 0.2 },
      { spot: around(peak, 0.08, turn + 2.2), reach: 0.12, height: 0.15 },
    ];
    for (const { spot, reach, height } of spots) {
      const base = heightAt(spot) - 0.05;
      const group = new Group();
      const cone = new Mesh(new ConeGeometry(reach, height + 0.05, SIDES).translate(0, (height + 0.05) / 2, 0), rock);
      const share = 0.4;
      const cap = new Mesh(new ConeGeometry(reach * share, (height + 0.05) * share, SIDES).translate(0, (height + 0.05) * (1 - share / 2), 0), snow);
      cap.scale.set(1.06, 1.004, 1.06);
      group.add(cone, cap);
      group.children.forEach((part) => (part.castShadow = part.receiveShadow = true));
      group.quaternion.setFromUnitVectors(UP, spot);
      group.rotateY(i + turn);
      group.position.copy(spot).multiplyScalar(RADIUS + base);
      root.add(group);
      mountains.push({ spot, reach, height });
    }
  }
  return { root, mountains };
}

export function createTrees(material: Material, mountains: Mountain[]) {
  const random = createRandom(11);
  const spots: Vector3[] = [];
  for (let tries = 0; tries < 3200 && spots.length < TREES; tries++) {
    const spot = new Vector3(random() * 2 - 1, random() * 2 - 1, random() * 2 - 1);
    if (spot.lengthSq() > 1) continue;
    spot.normalize();
    if (canGrowTree(spot) && mountains.every((mountain) => mountain.spot.angleTo(spot) * RADIUS > mountain.reach + 0.05)) spots.push(spot);
  }

  const crown = new IcosahedronGeometry(0.05, 1).scale(1, 1.25, 1).translate(0, 0.115, 0);
  const trunk = new CylinderGeometry(0.008, 0.01, 0.07, 5).toNonIndexed().translate(0, 0.035, 0);
  const trees = new InstancedMesh(mergeGeometries([tint(crown, "#ffffff"), tint(trunk, "#7a5a40")]), material, spots.length);
  spots.forEach((_, i) => trees.setColorAt(i, new Color(LEAVES[Math.floor(random() * LEAVES.length)])));
  trees.castShadow = trees.receiveShadow = true;
  trees.frustumCulled = false;

  const plants = spots.map((spot) => ({
    position: spot.clone().multiplyScalar(RADIUS + heightAt(spot) - 0.01),
    rotation: new Quaternion().setFromUnitVectors(UP, spot),
    size: 0.7 + random() * 0.8,
    bornAt: 0.7 + random() * 1.4,
  }));
  const matrix = new Matrix4();
  const scale = new Vector3();
  let grown = false;

  function grow(age: number) {
    if (grown) return;
    plants.forEach(({ position, rotation, size, bornAt }, i) => {
      scale.setScalar(Math.max(popOut((age - bornAt) / 0.6), 0.0001) * size);
      trees.setMatrixAt(i, matrix.compose(position, rotation, scale));
    });
    trees.instanceMatrix.needsUpdate = true;
    grown = age > TREES_GROWN_AT;
  }
  return { trees, grow };
}

export function createRailway({ rail, wood }: Materials) {
  const group = new Group();
  for (const side of [-1, 1] as const) group.add(new Mesh(new TubeGeometry(railCurve(side), 520, 0.0065, 5, true), rail));
  const ties = new InstancedMesh(new BoxGeometry(0.13, 0.012, 0.024), wood, RAIL_TIES);
  const matrix = new Matrix4();
  for (let i = 0; i < RAIL_TIES; i++) ties.setMatrixAt(i, railFrame(i / RAIL_TIES, matrix));
  group.add(ties);
  group.children.forEach((child) => (child.receiveShadow = true));
  return group;
}

const PUFFS = [[-0.17, 0.085, 0], [-0.05, 0.13, 0], [0.09, 0.115, 0], [0.2, 0.075, 0], [0.03, 0.1, 0.1]];

export function createClouds(material: Material) {
  const random = createRandom(4);
  const root = new Group();
  for (let i = 0; i < 9; i++) {
    const spot = direction(-40 + random() * 95, i * 40 + random() * 30);
    const cloud = new Group();
    for (const [x, size, z] of PUFFS) {
      const puff = new Mesh(new IcosahedronGeometry(size * (0.9 + random() * 0.3), 3), material);
      puff.position.set(x, size * 0.55, z);
      puff.scale.y = 0.72;
      puff.castShadow = true;
      cloud.add(puff);
    }
    cloud.position.copy(spot).multiplyScalar(3.02 + random() * 0.25);
    cloud.quaternion.setFromUnitVectors(UP, spot);
    root.add(cloud);
  }

  const drift = (time: number, age: number) => {
    root.rotation.y = 0.45 + time * 0.025;
    root.scale.setScalar(0.8 + 0.2 * smooth(0.9, 2.2, age));
  };
  return { root, drift };
}

const FLOCKS = [
  { tilt: 0.5, start: 0, speed: 0.16, height: 2.62 },
  { tilt: -0.9, start: 2.4, speed: 0.12, height: 2.75 },
];
const FORMATION = [[0, 0], [-0.1, -0.09], [0.1, -0.1], [-0.2, -0.19]];

/** Small flocks that circle the planet. */
export function createBirds(material: Material) {
  const wing = new BufferGeometry().setAttribute("position", new BufferAttribute(new Float32Array([0, 0, 0.022, 0, 0, -0.022, 0.075, 0, -0.012]), 3));
  wing.computeVertexNormals();
  const root = new Group();
  const wings: { mesh: Mesh; side: number; beat: number }[] = [];
  const orbits = FLOCKS.map(({ tilt, height }) => {
    const plane = new Group();
    plane.rotation.z = tilt;
    const orbit = new Group();
    plane.add(orbit);
    root.add(plane);
    FORMATION.forEach(([x, z], i) => {
      const bird = new Group();
      bird.position.set(x, height + i * 0.02, z);
      for (const side of [1, -1]) {
        const mesh = new Mesh(wing, material);
        mesh.scale.x = side;
        bird.add(mesh);
        wings.push({ mesh, side, beat: i * 1.3 });
      }
      orbit.add(bird);
    });
    return orbit;
  });

  const fly = (time: number, age: number) => {
    root.visible = age > 2;
    FLOCKS.forEach(({ start, speed }, i) => (orbits[i].rotation.x = start + time * speed));
    wings.forEach(({ mesh, side, beat }) => (mesh.rotation.z = side * (0.15 + Math.sin(time * 9 + beat) * 0.55)));
  };
  return { root, fly };
}

/** One sailing boat for each wide sea, going round in a slow circle. */
export function createBoats({ roof, wall, wood }: Materials) {
  const root = new Group();
  const boats = findSeas(3, 0.26).map((sea, i) => {
    const boat = new Group();
    const hull = new Mesh(new CylinderGeometry(0.036, 0.022, 0.03, 4, 1).rotateY(Math.PI / 4).scale(0.8, 1, 2), roof);
    hull.position.y = 0.012;
    const mast = new Mesh(new CylinderGeometry(0.004, 0.004, 0.16, 6), wood);
    mast.position.y = 0.1;
    const sail = new Mesh(new CylinderGeometry(0.001, 0.055, 0.12, 3).scale(0.12, 1, 1), wall);
    sail.position.set(0, 0.105, -0.02);
    boat.add(hull, mast, sail);
    boat.children.forEach((part) => (part.castShadow = true));
    boat.matrixAutoUpdate = false;
    root.add(boat);
    return { boat, sea, start: i * 2 };
  });

  const [forward, side] = [new Vector3(), new Vector3()];
  const sail = (time: number, age: number) => {
    root.visible = age > 1.4;
    boats.forEach(({ boat, sea, start }) => {
      const angle = start + time * 0.14;
      const up = around(sea, 0.13, angle);
      forward.copy(around(sea, 0.13, angle + 0.05)).sub(up).normalize();
      side.crossVectors(up, forward).normalize();
      boat.matrix.makeBasis(side, up, forward).setPosition(up.multiplyScalar(RADIUS - 0.014 + Math.sin(time * 1.6 + start) * 0.004));
    });
  };
  return { root, sail };
}
