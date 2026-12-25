import {
  Color, DirectionalLight, Group, HemisphereLight, Matrix4, Mesh, Quaternion, Scene, SphereGeometry, Vector3, type Object3D,
} from "three";
import { createLandmarks, type Landmark, type Places } from "./landmarks";
import { applyPalette, createMaterials } from "./materials";
import { clamp, direction, easeOut, lerp, popOut, smooth } from "./math";
import { createTrain } from "./train";
import { createBirds, createBoats, createClouds, createMountains, createRailway, createTrees } from "./scenery";
import { RADIUS, createGround, monument, stations } from "./terrain";

export type View = {
  orientation: Quaternion;
  focused: string;
  hovered: string;
  time: number;
  age: number;
  /** Landmarks shrink away left of this world x, so they never stand in the text. */
  textEdge: number;
  /** 0 shows every landmark, 1 only the ones on top of the planet, which belong to the section being read. */
  topOnly: number;
};

/** Rotation that brings a spot on the planet to a direction in front of the camera, with south facing the viewer. */
export function turnTo(spot: Vector3, target: Vector3) {
  const south = new Vector3(0, -1, 0).addScaledVector(spot, spot.y).normalize();
  const from = new Matrix4().makeBasis(new Vector3().crossVectors(spot, south), spot, south);
  const front = new Vector3(0, 0, 1).addScaledVector(target, -target.z).normalize();
  const to = new Matrix4().makeBasis(new Vector3().crossVectors(target, front), target, front);
  return new Quaternion().setFromRotationMatrix(to.multiply(from.transpose()));
}

const ON_TOP = new Vector3(0, 0.84, 0.54).normalize();
const poses = [
  turnTo(direction(30, 14), new Vector3(-0.05, 0.42, 0.9).normalize()),
  ...stations.map((station) => turnTo(station, ON_TOP)),
];
/** The R on top, facing the reader. */
export const logoPose = turnTo(monument, ON_TOP);

/** Orientation for a scroll position: 0 is the hero, then one step per station. */
export function poseAt(section: number, out: Quaternion) {
  const from = clamp(Math.floor(section), 0, poses.length - 2);
  return out.slerpQuaternions(poses[from], poses[from + 1], section - from);
}

export function createPlanet(places: Places, shadowSize: number) {
  const scene = new Scene();
  const body = new Group();
  scene.add(body);

  const materials = createMaterials();
  const { geometry, heights, shades } = createGround();
  const ground = new Mesh(geometry, materials.ground);
  ground.castShadow = ground.receiveShadow = true;
  const sea = new Mesh(new SphereGeometry(RADIUS - 0.018, 96, 64), materials.sea);
  sea.receiveShadow = true;

  const { root: buildings, landmarks, solids, signal } = createLandmarks(materials, places);
  const { root: range, mountains } = createMountains(materials);
  const { trees, grow } = createTrees(materials.tree, mountains);
  const train = createTrain(materials);
  const clouds = createClouds(materials.cloud);
  const birds = createBirds(materials.bird);
  const boats = createBoats(materials);
  body.add(ground, sea, buildings, range, trees, createRailway(materials), train.root, clouds.root, birds.root, boats.root);

  const sky = new HemisphereLight();
  const sun = new DirectionalLight();
  sun.position.set(-4.5, 5.5, 7);
  sun.castShadow = true;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  Object.assign(sun.shadow.camera, { left: -3.6, right: 3.6, top: 3.6, bottom: -3.6, near: 1, far: 18 });
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 4;
  const glow = new DirectionalLight();
  glow.position.set(6, 1, -5);
  scene.add(sky, sun, glow);

  function setTheme(dark: boolean) {
    const palette = applyPalette(materials, dark);
    signal.forEach((ring) => ring.material.color.set(materials.accent.color));

    const [sand, grass, forest, mixed] = [palette.sand, palette.grass, palette.forest, "#000"].map((color) => new Color(color));
    const { color } = geometry.attributes;
    heights.forEach((height, i) => {
      mixed.copy(grass).lerp(forest, clamp(smooth(0.03, 0.08, height) + shades[i] * 0.45, 0, 1));
      mixed.lerp(sand, 1 - smooth(0, 0.022, height));
      color.setXYZ(i, mixed.r, mixed.g, mixed.b);
    });
    color.needsUpdate = true;

    sky.color.set(dark ? "#b9c9ea" : "#f2f8ff");
    sky.groundColor.set(dark ? "#1c2430" : "#a9b89a");
    sky.intensity = dark ? 0.9 : 1.7;
    sun.color.set(dark ? "#cfdcff" : "#fff4de");
    sun.intensity = dark ? 1.5 : 2.1;
    glow.color.set(dark ? "#6f9dff" : "#ffe3b5");
    glow.intensity = dark ? 1.2 : 0.6;
  }

  const position = new Vector3();
  const growth = new Map<Landmark, number>(landmarks.map((landmark) => [landmark, 1]));
  const clearOfText = (object: Object3D, textEdge: number) => smooth(textEdge - 0.35, textEdge, object.getWorldPosition(position).x);

  function update({ orientation, focused, hovered, time, age, textEdge, topOnly }: View, ease: number) {
    body.quaternion.copy(orientation);
    body.scale.setScalar(Math.max(easeOut(age / 1.5), 0.001));
    body.updateMatrixWorld();

    for (const landmark of landmarks) {
      const { object, place, bornAt } = landmark;
      const goal = place.id === hovered ? 1.15 : place.id === focused ? 1.12 : 1;
      const size = lerp(growth.get(landmark)!, goal, ease);
      growth.set(landmark, size);
      object.scale.setScalar(Math.max(popOut((age - bornAt) / 0.75) * size * clearOfText(object, textEdge) * lerp(1, smooth(0.3, 0.9, position.y), topOnly), 0.0001));
    }
    clouds.root.children.forEach((cloud) => cloud.scale.setScalar(Math.max(clearOfText(cloud, textEdge), 0.0001)));

    grow(age);
    clouds.drift(time, age);
    birds.fly(time, age);
    boats.sail(time, age);
    signal.forEach((ring, i) => {
      const phase = (time * 0.35 + i / signal.length) % 1;
      ring.scale.setScalar(0.04 + phase * 0.42);
      ring.material.opacity = (1 - phase) * 0.75;
    });
  }

  return { scene, body, materials, landmarks, solids, mountains, train, setTheme, update };
}
