import { BoxGeometry, CylinderGeometry, Group, IcosahedronGeometry, Matrix4, Mesh, Vector3, type BufferGeometry, type Material } from "three";
import type { Materials } from "./materials";
import { lerp } from "./math";
import { RADIUS, RAIL_LENGTH, railFrame, railShareNear, stations } from "./terrain";

const SPEED = 0.3;
const TOUR_SPEED = 0.5;
const STOP_SECONDS = 6;
/** The car with the bench. */
const SEAT_CAR = 1;
const SEAT_HEIGHT = 0.02;
const CARS = 6;
const CAR_SPACING = 0.215;
const CAR_REACH = 0.075;
const CAR_TOP = 0.15;
/** The driver looks this far ahead, and leaves this much room beside the train. */
const LOOKOUT = 0.42;
const CLEARANCE = 0.17;
/** Reaches past the lookout, so a waiting train can always be boarded. */
const BOARDING_DISTANCE = 0.75;
const BRAKE_RATE = 6;
const START_RATE = 1.2;
const PUFFS = 7;

/** An engine and five wagons that carry parcels of data around the planet. It waits for anyone who is in the way. */
export function createTrain({ dark, wall, accent, window, blue, yellow, green, wood, cloud }: Materials) {
  const root = new Group();
  const part = (geometry: BufferGeometry, material: Material, y: number, z: number) => {
    const object = new Mesh(geometry, material);
    object.position.set(0, y, z);
    object.castShadow = object.receiveShadow = true;
    return object;
  };
  const box = (w: number, h: number, d: number, material: Material, y: number, z: number) => part(new BoxGeometry(w, h, d), material, y, z);
  const loads = [yellow, blue, wall, green, accent];

  const cars = Array.from({ length: CARS }, (_, i) => {
    const group = new Group();
    if (i === 0) {
      group.add(
        box(0.095, 0.05, 0.19, dark, 0.047, 0),
        box(0.09, 0.085, 0.075, accent, 0.115, -0.05),
        box(0.1, 0.012, 0.09, dark, 0.163, -0.05),
        box(0.07, 0.035, 0.004, window, 0.127, -0.0105),
        part(new CylinderGeometry(0.036, 0.036, 0.11, 20).rotateX(Math.PI / 2), accent, 0.105, 0.04),
        part(new CylinderGeometry(0.016, 0.011, 0.055, 12), dark, 0.16, 0.07),
      );
    } else if (i === SEAT_CAR) {
      // An open carriage: a floor, low sides and a bench.
      group.add(
        box(0.105, 0.02, 0.18, dark, 0.035, 0),
        box(0.105, 0.045, 0.012, yellow, 0.067, 0.084),
        box(0.105, 0.075, 0.012, yellow, 0.082, -0.084),
        box(0.07, 0.022, 0.05, wood, 0.056, -0.05),
      );
      for (const side of [-1, 1]) {
        const panel = box(0.01, 0.045, 0.156, yellow, 0.067, 0);
        panel.position.x = side * 0.0475;
        group.add(panel);
      }
    } else {
      group.add(
        box(0.095, 0.02, 0.17, dark, 0.035, 0),
        box(0.082, 0.08, 0.066, loads[(i - 1) % loads.length], 0.085, 0.038),
        box(0.082, 0.065, 0.066, loads[(i + 1) % loads.length], 0.0775, -0.038),
      );
    }
    group.matrixAutoUpdate = false;
    root.add(group);
    return { group, spot: new Vector3(0, 0, 1), reach: CAR_REACH, top: CAR_TOP };
  });

  const puffs = Array.from({ length: PUFFS }, () => {
    const puff = new Mesh(new IcosahedronGeometry(0.03, 2), cloud);
    cars[0].group.add(puff);
    return puff;
  });

  const probe = new Matrix4();
  const point = new Vector3();
  let travelled = 0.4;
  let speed = SPEED;
  let steam = 0;

  const directionAt = (distance: number) => point.setFromMatrixPosition(railFrame(distance / RAIL_LENGTH, probe)).normalize();
  const stops = stations.map((station) => railShareNear(station) * RAIL_LENGTH);
  let waiting = 0;
  let stopped = -1;
  let lastStop = -1;

  /** How far the seat still has to go to a stop, always forwards. */
  const distanceTo = (stop: number) => (((stops[stop] - travelled + SEAT_CAR * CAR_SPACING) % RAIL_LENGTH) + RAIL_LENGTH) % RAIL_LENGTH;

  /** With a passenger the train is a tour: faster between the sections, with a break at each. */
  function tourSpeed(seconds: number) {
    if (waiting > 0) {
      waiting -= seconds;
      if (waiting <= 0) stopped = -1;
      return 0;
    }
    const arriving = stops.findIndex((_, i) => i !== lastStop && distanceTo(i) < 0.1);
    if (arriving < 0) return TOUR_SPEED;
    [waiting, stopped, lastStop] = [STOP_SECONDS, arriving, arriving];
    return 0;
  }

  const isClose = (spot: Vector3, person: Vector3) => spot.angleTo(person) * RADIUS < CLEARANCE;

  function isBlockedBy(person: Vector3) {
    if (cars.some(({ spot }) => isClose(spot, person))) return true;
    for (let ahead = 0; ahead <= LOOKOUT; ahead += 0.09) if (isClose(directionAt(travelled + ahead), person)) return true;
    return false;
  }

  function drive(seconds: number, age: number, person: Vector3 | null, hasPassenger: boolean) {
    root.visible = age > 1.8;
    if (!hasPassenger) [waiting, stopped, lastStop] = [0, -1, -1];
    const goal = hasPassenger ? tourSpeed(seconds) : person !== null && isBlockedBy(person) ? 0 : SPEED;
    speed = lerp(speed, goal, 1 - Math.exp(-(goal === 0 ? BRAKE_RATE : START_RATE) * seconds));
    travelled = (travelled + speed * seconds) % RAIL_LENGTH;
    cars.forEach(({ group, spot }, i) => {
      railFrame((travelled - i * CAR_SPACING) / RAIL_LENGTH, group.matrix);
      spot.setFromMatrixPosition(group.matrix).normalize();
    });

    // Steam thins out while the train waits.
    steam += seconds * (0.25 + speed);
    puffs.forEach((puff, i) => {
      const phase = (steam + i / PUFFS) % 1;
      puff.position.set(Math.sin(i * 2.4) * 0.02 * phase, 0.19 + phase * 0.2, 0.07 - phase * (0.05 + speed * 0.6));
      puff.scale.setScalar(Math.sin(Math.min(phase * 1.15, 1) * Math.PI) * (0.5 + phase) + 0.001);
    });
  }
  return {
    root,
    cars,
    drive,
    seat: { matrix: cars[SEAT_CAR].group.matrix, height: SEAT_HEIGHT },
    /** The stop the train is waiting at, or -1. */
    stoppedAt: () => stopped,
    /** The stop that comes next. */
    nextStop: () => stops.reduce((best, _, i) => (i !== lastStop && (best < 0 || distanceTo(i) < distanceTo(best)) ? i : best), -1),
    /** True for someone who climbed or jumped onto a car. */
    isUnder: (person: Vector3, altitude: number) => altitude > CAR_TOP - 0.02 && altitude < CAR_TOP + 0.1 && cars.some(({ spot }) => spot.angleTo(person) * RADIUS < CAR_REACH),
    isNear: (person: Vector3) => cars.some(({ spot }) => spot.angleTo(person) * RADIUS < BOARDING_DISTANCE),
  };
}
