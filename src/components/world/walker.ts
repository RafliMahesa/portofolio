import { BoxGeometry, CapsuleGeometry, Group, Matrix4, Mesh, Quaternion, SphereGeometry, Vector3, type BufferGeometry, type Material } from "three";
import type { Landmark } from "./landmarks";
import type { Materials } from "./materials";
import { clamp } from "./math";
import { turnTo } from "./planet";
import type { Mountain } from "./scenery";
import { RADIUS, heightAt } from "./terrain";

/** Something to bump into, climb and stand on. top is its height above the bare planet. */
export type Solid = { spot: Vector3; reach: number; top: number };
/** A moving thing with a seat. matrix places it on the planet. */
export type Seat = { matrix: Matrix4; height: number };

const UP = new Vector3(0, 1, 0);
const SPEED = 0.85;
const CLIMB_SPEED = 0.9;
/** Pushing against a wall this long starts the climb, so brushing past one does not. */
const CLIMB_DELAY = 0.25;
const JUMP_SPEED = 1.7;
const GRAVITY = 5;
const BODY = 0.045;
const STEP_HEIGHT = 0.04;
const GREETING_DISTANCE = 0.32;
/** How far the feet sink when wading through the sea. */
const WADING_HEIGHT = -0.07;
/** Radians per second the view swings round while walking sideways. */
const FOLLOW_RATE = 1.4;
/** After the reader looks around, the ride leaves the view alone for a while. */
const LOOK_REST = 2.5;

function createFigure({ accent, blue, yellow, skin, wood }: Materials) {
  const root = new Group();
  const part = (geometry: BufferGeometry, material: Material, x: number, y: number, z: number) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    root.add(mesh);
    return mesh;
  };
  // Limbs hang from their pivot, so turning them swings them.
  const leg = new BoxGeometry(0.034, 0.075, 0.036).translate(0, -0.0375, 0);
  const arm = new CapsuleGeometry(0.013, 0.05, 4, 10).translate(0, -0.03, 0);
  const legs = [-0.022, 0.022].map((x) => part(leg, blue, x, 0.075, 0));
  const arms = [0.057, -0.057].map((x) => part(arm, accent, x, 0.15, 0));
  part(new CapsuleGeometry(0.044, 0.045, 6, 18), accent, 0, 0.118, 0);
  part(new BoxGeometry(0.06, 0.07, 0.035), yellow, 0, 0.128, -0.052);
  part(new SphereGeometry(0.04, 24, 18), skin, 0, 0.212, 0);
  part(new SphereGeometry(0.0425, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2.1), wood, 0, 0.216, 0);
  part(new BoxGeometry(0.05, 0.007, 0.035), wood, 0, 0.222, 0.048);
  return { root, legs, arms };
}

type Scene = { landmarks: Landmark[]; solids: Solid[]; mountains: Mountain[] };

/** A small person who stays on top of the world while the planet rolls under their feet. */
export function createWalker(materials: Materials, { landmarks, solids, mountains }: Scene) {
  const { root: figure, legs, arms } = createFigure(materials);
  figure.visible = false;

  const orientation = new Quaternion();
  const inverse = new Quaternion();
  const roll = new Quaternion();
  const axis = new Vector3();
  const move = new Vector3();
  const seat = new Vector3();
  let target: { spot: Vector3; climb: boolean } | null = null;
  let [stride, heading, altitude, fall, pushing, sinceLook] = [0, 0, 0, 0, 0, 0];
  let seated = false;
  /** Holding on to a wall. Letting go of the keys keeps the grip, walking away or jumping loses it. */
  let clinging = false;

  const underFeet = (turn: Quaternion) => UP.clone().applyQuaternion(inverse.copy(turn).invert());
  const gapTo = ({ spot, reach }: { spot: Vector3; reach: number }, place: Vector3) => Math.acos(clamp(spot.dot(place), -1, 1)) * RADIUS - reach;

  /** The highest thing under the feet that they are already level with. */
  function floorAt(place: Vector3) {
    const ground = heightAt(place);
    let floor = ground < 0 ? WADING_HEIGHT : ground;
    for (const mountain of mountains) {
      const slope = 1 - (gapTo(mountain, place) + mountain.reach) / mountain.reach;
      if (slope > 0) floor = Math.max(floor, ground + slope * mountain.height);
    }
    for (const solid of solids) if (altitude >= solid.top - STEP_HEIGHT && gapTo(solid, place) < BODY) floor = Math.max(floor, solid.top);
    return floor;
  }

  /** Turns the view around the figure. The planet and the figure swing together, so the camera can stay put. */
  function look(angle: number) {
    orientation.premultiply(roll.setFromAxisAngle(UP, angle)).normalize();
    heading += angle;
  }

  /** Takes a step unless something tall is in the way. Stepping back out of it is always allowed. */
  function advance(x: number, z: number) {
    const distance = Math.hypot(x, z);
    if (distance < 1e-5) return false;
    axis.set(x, 0, z).cross(UP).normalize();
    const next = roll.setFromAxisAngle(axis, distance / RADIUS).multiply(orientation).clone();
    const [here, there] = [underFeet(orientation), underFeet(next)];
    const blocked = solids.some((solid) => {
      const gap = gapTo(solid, there);
      // A climb has to clear the edge, or the figure slips right back off it.
      const clear = solid.top + (clinging ? 0.02 : -STEP_HEIGHT);
      return gap < BODY && altitude < clear && gap < gapTo(solid, here);
    });
    if (!blocked) orientation.copy(next.normalize());
    return !blocked;
  }

  function aim(keys: { x: number; z: number }) {
    move.set(keys.x, 0, keys.z);
    if (move.lengthSq() > 0) target = null;
    if (!target) return;
    move.copy(target.spot).applyQuaternion(orientation);
    if (move.y > 0.9998) target = null;
    move.y = 0;
    if (!target) move.set(0, 0, 0);
  }

  function step(seconds: number, keys: { x: number; z: number }) {
    if (seated) return look(keys.x * FOLLOW_RATE * seconds);
    if (keys.x) look(keys.x * FOLLOW_RATE * seconds);
    aim(keys);

    let [walking, climbing] = [false, false];
    if (move.lengthSq() > 1e-8) {
      const mayClimb = !target || target.climb;
      move.normalize().multiplyScalar(SPEED * seconds);
      // Straight ahead first, then slide along whatever is in the way.
      walking = advance(move.x, move.z) || advance(move.x, 0) || advance(0, move.z);
      pushing = walking ? 0 : pushing + seconds;
      climbing = !walking && mayClimb && pushing > CLIMB_DELAY;
      if (!walking && !mayClimb) target = null;
      clinging = climbing || (clinging && !walking);
      const turn = Math.atan2(move.x, move.z) - heading;
      heading += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(seconds * 12, 1);
    } else pushing = 0;

    if (climbing) [altitude, fall] = [altitude + CLIMB_SPEED * seconds, 0];
    else if (!clinging) {
      const floor = floorAt(underFeet(orientation));
      const onGround = fall <= 0 && altitude - floor < STEP_HEIGHT;
      fall = onGround ? 0 : fall - GRAVITY * seconds;
      altitude = onGround ? floor : Math.max(altitude + fall * seconds, floor);
    }

    stride = walking || climbing ? stride + seconds * 13 : 0;
    const swing = Math.sin(stride) * 0.75;
    legs.forEach((leg, i) => (leg.rotation.x = i ? -swing : swing));
    arms.forEach((arm, i) => (arm.rotation.x = clinging ? -2.6 + (i ? swing : -swing) * 0.6 : i ? -swing : swing));
    figure.position.set(0, RADIUS + altitude + Math.abs(swing) * 0.012, 0);
    figure.rotation.y = heading;
  }

  /** Keeps the figure on a moving seat and swings the view round to face the way it goes. */
  function sitOn({ matrix, height }: Seat, seconds: number) {
    seat.setFromMatrixPosition(matrix).normalize().applyQuaternion(orientation);
    const shift = roll.setFromUnitVectors(seat, UP);
    const far = seat.angleTo(UP) > 0.04;
    // The hop on board takes a moment. After that the figure sticks to the seat.
    orientation.premultiply(far ? new Quaternion().slerp(shift, 1 - Math.exp(-9 * seconds)) : shift).normalize();
    altitude += (height - altitude) * (far ? 1 - Math.exp(-9 * seconds) : 1);

    const ahead = axis.setFromMatrixColumn(matrix, 2).applyQuaternion(orientation);
    sinceLook += seconds;
    if (sinceLook > LOOK_REST) look(Math.atan2(ahead.x, -ahead.z) * (1 - Math.exp(-1.6 * seconds)));
    ahead.setFromMatrixColumn(matrix, 2).applyQuaternion(orientation);
    heading = Math.atan2(ahead.x, ahead.z);

    legs.forEach((leg) => (leg.rotation.x = -1.45));
    arms.forEach((arm) => (arm.rotation.x = -0.5));
    figure.position.set(0, RADIUS + altitude, 0);
    figure.rotation.y = heading;
  }

  return {
    figure,
    orientation,
    step,
    sitOn,
    look(angle: number) {
      sinceLook = 0;
      look(angle);
    },
    altitude: () => altitude,
    isSeated: () => seated,
    sit() {
      [seated, clinging, target, sinceLook] = [true, false, null, LOOK_REST];
    },
    /** Hops off to the side where the nearest landmark is. */
    standUp() {
      if (!seated) return;
      seated = false;
      const [nearest] = [...landmarks].sort((a, b) => gapTo(a, underFeet(orientation)) - gapTo(b, underFeet(orientation)));
      const side = new Vector3(Math.cos(heading), 0, -Math.sin(heading));
      if (side.dot(move.copy(nearest.spot).applyQuaternion(orientation)) < 0) side.negate();
      orientation.premultiply(roll.setFromAxisAngle(axis.copy(side).cross(UP).normalize(), 0.26 / RADIUS)).normalize();
      fall = JUMP_SPEED * 0.6;
      altitude += STEP_HEIGHT;
    },
    /** Puts the figure just south of a station, facing it. */
    startAt(station: Vector3) {
      const south = new Vector3(0, -1, 0).addScaledVector(station, station.y).normalize();
      orientation.copy(turnTo(station.clone().addScaledVector(south, 0.46).normalize(), UP));
      [target, heading, fall, pushing, seated, clinging] = [null, Math.PI, 0, 0, false, false];
      altitude = heightAt(underFeet(orientation));
    },
    /** Walks to a spot. Picking a landmark the figure already stands next to climbs it. */
    walkTo(spot: Vector3, landmark?: Landmark) {
      target = { spot: spot.clone(), climb: landmark !== undefined && gapTo(landmark, underFeet(orientation)) < BODY * 3 };
    },
    jump() {
      if (clinging) {
        clinging = false;
        return;
      }
      if (fall !== 0) return;
      altitude += STEP_HEIGHT;
      fall = JUMP_SPEED;
    },
    /** Where the figure stands, as a direction on the planet. */
    position: () => underFeet(orientation),
    /** The closest landmark within greeting distance. */
    nearby() {
      const here = underFeet(orientation);
      const [closest] = landmarks.map((landmark) => ({ landmark, gap: gapTo(landmark, here) })).sort((a, b) => a.gap - b.gap);
      return closest && closest.gap < GREETING_DISTANCE ? closest.landmark.place : null;
    },
  };
}
