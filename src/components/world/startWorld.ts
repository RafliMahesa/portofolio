import {
  MathUtils, Mesh, PCFSoftShadowMap, PerspectiveCamera, Quaternion, Raycaster, Texture, Vector2, Vector3, WebGLRenderer, type Material,
} from "three";
import type { Place, Places } from "./landmarks";
import { clamp, easeOut, lerp, smooth } from "./math";
import { NO_TEXT, createPageReader, frameFor, isWide } from "./pageView";
import { createPlanet, logoPose, poseAt } from "./planet";
import { RADIUS, monument, stations } from "./terrain";
import { createWalker } from "./walker";

const UP = new Vector3(0, 1, 0);
const RIGHT = new Vector3(1, 0, 0);
const FIELD_OF_VIEW = 32;
const EASE_RATE = 4.5;
const SLOW_FRAME_MS = 30;
const DRAG_THRESHOLD = 6;
/** Anyone higher up than this is not in the way of the train. */
const TRAIN_HEIGHT = 0.12;
const SWIPE_REST_MS = 250;
const TURN_PER_PIXEL = 0.006;
/** Middle of the R, measured from the middle of the planet. */
const LOGO_HEIGHT = RADIUS + 0.45;
const WALK_TARGET = new Vector3(0, RADIUS + 0.38, -0.3);
const WALK_DISTANCE = 4.45;
const WALK_TILT = { low: 0.1, start: 0.34, high: 1.1 };
/** How far the reader can zoom: [out, in]. */
const ZOOM = { page: [1, 2.6], walk: [0.6, 1.8] } as const;
const KEYS: Record<string, [x: number, z: number]> = {
  ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0],
};

export type WalkStatus = {
  /** The landmark next to the figure, or the stop the train waits at. */
  place: Place | null;
  train: "far" | "near" | "riding";
  nextStop: string;
};

export type WorldOptions = {
  places: Places;
  onHover: (place: Place | null, x: number, y: number) => void;
  /** A landmark was picked on the page. */
  onPick: (place: Place) => void;
  /** Walking: what is within reach changed. */
  onStatus: (status: WalkStatus) => void;
};

export type World = { stop: () => void; setWalking: (walking: boolean) => void; toggleRide: () => void; setPaused: (paused: boolean) => void };

/** Runs the planet on a canvas. Returns null without WebGL. */
export function startWorld(canvas: HTMLCanvasElement, { places, onHover, onPick, onStatus }: WorldOptions): World | null {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return null;
  }
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const planet = createPlanet(places, innerWidth < 900 ? 1024 : 2048);
  const walker = createWalker(planet.materials, {
    landmarks: planet.landmarks,
    solids: [...planet.solids, ...planet.train.cars],
    mountains: planet.mountains,
  });
  planet.scene.add(walker.figure);
  const camera = new PerspectiveCamera(FIELD_OF_VIEW, 1, 0.1, 60);
  const raycaster = new Raycaster();
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const readPage = createPageReader([...places.offices, ...places.screens].map(({ id }) => id));

  const mouse = { x: 0, y: 0 };
  const shown = { section: 0, x: 0, y: 0, lean: 0, walk: 0, zoom: 1, walkZoom: 1 };
  const zoom = { page: 1, walk: 1 };
  const keys = new Set<string>();
  /** The reader's own turn of the planet, on top of the pose for the section. */
  const free = new Quaternion();
  const none = new Quaternion();
  const turn = new Quaternion();
  const pose = new Quaternion();
  const logo = new Vector3();
  const fling = new Vector2();
  let returning = false;
  let lastSection = 0;
  let walking = false;
  let paused = false;
  let walkTilt = WALK_TILT.start;
  const walkCamera = new Vector3();
  const walkTarget = new Vector3();
  let status: WalkStatus = { place: null, train: "far", nextStop: "" };
  let rise = 0;
  let hovered: Place | null = null;
  let [width, height] = [1, 1];
  let [quality, slowFrames] = [1, 0];
  let [time, age, last] = [0, 0, performance.now()];
  let frame = 0;
  let visible = true;

  const spin = (x: number, y: number) => {
    free.premultiply(turn.setFromAxisAngle(UP, x)).premultiply(turn.setFromAxisAngle(RIGHT, y)).normalize();
  };

  function zoomBy(factor: number) {
    const mode = walking ? "walk" : "page";
    const [least, most] = ZOOM[mode];
    zoom[mode] = clamp(zoom[mode] * factor, least, most);
    // Whatever way the reader had turned the planet, zooming in on the hero ends at the R.
    if (!walking && lastSection === 0 && factor > 1) {
      returning = true;
      fling.set(0, 0);
    }
    wake();
  }

  function updateFree(section: number, seconds: number, ease: number) {
    // A turn made in one section is undone on the way to the next, so every station still faces the reader.
    if (Math.round(section) !== lastSection) [returning, lastSection] = [true, Math.round(section)];
    if (canvas.matches(":active")) return;
    spin(fling.x, fling.y);
    fling.multiplyScalar(0.94);
    if (returning) {
      free.slerp(none, ease);
      if (free.angleTo(none) < 0.01) returning = false;
    } else if (!still && !isWide() && section < 0.02 && zoom.page === 1) spin(seconds * 0.12, 0);
  }

  /** How far the hero has zoomed in on the R. */
  const closeness = () => smooth(1, 1.7, shown.zoom) * (1 - smooth(0, 1, shown.section));

  function placeCamera(walk: number) {
    const { radius, middle, tilt, textEdge, ...place } = frameFor(shown.section, width, height, shown.zoom);
    const distance = (RADIUS * height) / (2 * Math.tan(MathUtils.degToRad(FIELD_OF_VIEW / 2)) * radius);
    walkCamera.set(0, Math.sin(walkTilt), Math.cos(walkTilt)).multiplyScalar(WALK_DISTANCE / shown.walkZoom).add(walkTarget.copy(WALK_TARGET).setY(WALK_TARGET.y + rise));
    camera.position.set(0, Math.sin(tilt) * distance + shown.y * 0.15, Math.cos(tilt) * distance).lerp(walkCamera, walk);
    camera.lookAt(new Vector3().lerp(walkTarget, walk));
    camera.updateMatrixWorld();
    // Growing from its middle would push the R out of view, so the planet moves to keep it beside or above the headline.
    const seen = logo.applyMatrix4(camera.matrixWorldInverse).multiplyScalar(height / (2 * Math.tan(MathUtils.degToRad(FIELD_OF_VIEW / 2)) * -logo.z));
    const x = lerp(place.x, (isWide() ? width * 0.86 : middle) - seen.x, closeness());
    const y = lerp(place.y, height * (isWide() ? 0.45 : 0.3) + seen.y, closeness());
    // On small screens the card is tall, so the figure stands higher up.
    camera.setViewOffset(width, height, lerp(width / 2 - x, width / 2 - middle, walk), lerp(height / 2 - y, isWide() ? 0 : height * 0.13, walk), width, height);
    return walk > 0.05 ? NO_TEXT : ((textEdge - x) * RADIUS) / radius;
  }

  function reportStatus() {
    if (!walking || shown.walk < 0.9) return;
    const { train } = planet;
    const riding = walker.isSeated();
    const next: WalkStatus = {
      place: riding ? (places.stops[train.stoppedAt()] ?? null) : walker.nearby(),
      train: riding ? "riding" : train.isNear(walker.position()) ? "near" : "far",
      nextStop: riding ? places.stops[train.nextStop()].label : "",
    };
    if (next.place === status.place && next.train === status.train && next.nextStop === status.nextStop) return;
    onStatus((status = next));
  }

  function toggleRide() {
    if (walker.isSeated()) walker.standUp();
    else if (planet.train.isNear(walker.position())) walker.sit();
  }

  function draw(now: number) {
    frame = 0;
    const elapsed = Math.max(now - last, 0);
    const seconds = Math.min(elapsed / 1000, 0.05);
    last = now;
    slowFrames = elapsed > SLOW_FRAME_MS && elapsed < 200 ? slowFrames + 1 : 0;
    if (slowFrames > 12 && quality > 0.5) {
      quality *= 0.75;
      slowFrames = 0;
      resize();
    }
    if (still) age = 99;
    else {
      time += seconds;
      age += seconds;
    }

    const ease = still ? 1 : 1 - Math.exp(-EASE_RATE * seconds);
    const { section, focused, veil } = readPage();
    shown.section = lerp(shown.section, section, ease);
    shown.x = lerp(shown.x, mouse.x, ease);
    shown.y = lerp(shown.y, mouse.y, ease);
    shown.walk = clamp(shown.walk + (walking ? 1 : -1) * (still ? 1 : seconds / 1.3), 0, 1);
    shown.lean = lerp(shown.lean, planet.landmarks.find(({ place }) => place.id === focused)?.turn ?? 0, ease);
    shown.zoom = lerp(shown.zoom, zoom.page, ease);
    shown.walkZoom = lerp(shown.walkZoom, zoom.walk, ease);
    const walk = smooth(0, 1, shown.walk);

    updateFree(section, seconds, ease);
    poseAt(shown.section, pose).slerp(logoPose, closeness()).premultiply(turn.setFromAxisAngle(UP, shown.lean + shown.x * 0.12 - (1 - easeOut(age / 2.6)) * 2.6));
    logo.copy(monument).multiplyScalar(LOGO_HEIGHT).applyQuaternion(pose);
    pose.premultiply(free);
    if (shown.walk > 0) {
      const direction = { x: 0, z: 0 };
      if (shown.walk > 0.8) for (const key of keys) [direction.x, direction.z] = [direction.x + KEYS[key][0], direction.z + KEYS[key][1]];
      walker.step(seconds, direction);
      // Landing on the train is as good as pressing the button.
      if (!walker.isSeated() && planet.train.isUnder(walker.position(), walker.altitude())) walker.sit();
    }
    const onFoot = shown.walk > 0.5 && !walker.isSeated() && walker.altitude() < TRAIN_HEIGHT;
    planet.train.drive(still ? 0 : seconds, age, onFoot ? walker.position() : null, walker.isSeated());
    if (shown.walk > 0) {
      if (walker.isSeated()) walker.sitOn(planet.train.seat, seconds);
      pose.slerp(walker.orientation, walk);
    }
    rise = lerp(rise, Math.max(walker.altitude(), 0), ease);
    walker.figure.visible = shown.walk > 0;
    walker.figure.scale.setScalar(Math.max(smooth(0.35, 0.9, shown.walk), 0.001));

    const textEdge = placeCamera(walk);
    planet.update(
      {
        orientation: pose,
        // Buildings keep their size while someone can stand on them.
        focused: walking ? "" : focused,
        hovered: walking ? "" : (hovered?.id ?? ""),
        time,
        age,
        textEdge,
        topOnly: smooth(0, 1, shown.section) * (1 - walk),
      },
      ease,
    );
    // A planet zoomed in on the hero grows behind the headline.
    const covering = smooth(1.05, 1.6, shown.zoom) * (1 - smooth(0, 0.5, shown.section));
    // The headline runs wider than the text further down, so the veil has its own reach there.
    canvas.parentElement!.style.setProperty("--veil-end", covering > 0 ? "74vw" : "var(--text-end)");
    canvas.parentElement!.style.setProperty("--veil", String(Math.max(veil, isWide() ? covering : 0) * (1 - walk)));
    renderer.render(planet.scene, camera);
    reportStatus();
    if ((!still || walking) && !paused) wake();
  }

  function wake() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }

  function resize() {
    [width, height] = [canvas.clientWidth, canvas.clientHeight];
    if (!width || !height) return;
    camera.aspect = width / height;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2) * quality);
    renderer.setSize(width, height, false);
    wake();
  }

  function applyTheme() {
    planet.setTheme(root.classList.contains("dark"));
    wake();
  }

  /** What the pointer is on: a landmark, or a bare spot on the ground given as a direction on the planet. */
  function pick(event: PointerEvent) {
    const box = canvas.getBoundingClientRect();
    raycaster.setFromCamera(new Vector2(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2), camera);
    const { origin, direction } = raycaster.ray;
    const toCentre = -origin.dot(direction);
    const missSquared = origin.lengthSq() - toCentre ** 2;
    const surface = missSquared < RADIUS ** 2 ? toCentre - Math.sqrt(RADIUS ** 2 - missSquared) : Infinity;

    const [hit] = raycaster.intersectObjects(planet.landmarks.map(({ object }) => object));
    // The planet itself can be in the way.
    const landmark = hit && hit.distance < surface + 0.15 ? planet.landmarks.find(({ object }) => object.getObjectById(hit.object.id)) : undefined;
    const ground =
      surface < Infinity
        ? raycaster.ray.at(surface, new Vector3()).applyQuaternion(planet.body.quaternion.clone().invert()).normalize()
        : null;
    return { landmark, ground };
  }

  function hover(place: Place | null, event: PointerEvent) {
    hovered = place;
    canvas.style.cursor = place ? "pointer" : "";
    onHover(place, event.clientX, event.clientY);
    wake();
  }

  function steer(event: PointerEvent) {
    const { landmark, ground } = pick(event);
    const spot = landmark?.spot ?? ground;
    if (spot && !walker.isSeated()) walker.walkTo(spot, landmark);
  }

  const listeners = new AbortController();
  const { signal } = listeners;
  let pressed = { x: 0, y: 0, moved: false };
  const fingers = new Map<number, Vector2>();
  const pinch = () => {
    const [a, b] = [...fingers.values()];
    return { spread: a.distanceTo(b), middle: a.clone().add(b).multiplyScalar(0.5) };
  };

  addEventListener(
    "scroll",
    () => {
      // The landmark moves away from under the pointer, so its label would be wrong.
      if (hovered) onHover((hovered = null), 0, 0);
      wake();
    },
    { signal, passive: true },
  );
  addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" || still) return;
      mouse.x = (event.clientX / innerWidth) * 2 - 1;
      mouse.y = 1 - (event.clientY / innerHeight) * 2;
    },
    { signal, passive: true },
  );
  addEventListener(
    "keydown",
    (event) => {
      if (!walking || paused || event.ctrlKey || event.metaKey || event.altKey) return;
      if (hovered) onHover((hovered = null), 0, 0);
      if (event.code in KEYS) keys.add(event.code);
      else if (event.code === "KeyE") toggleRide();
      else if (event.code === "Space" && !(event.target instanceof HTMLButtonElement)) {
        if (walker.isSeated()) walker.standUp();
        else walker.jump();
      }
      else return;
      event.preventDefault();
    },
    { signal },
  );
  addEventListener("keyup", (event) => keys.delete(event.code), { signal });
  addEventListener("blur", () => keys.clear(), { signal });
  canvas.addEventListener(
    "pointerdown",
    (event) => {
      canvas.setPointerCapture(event.pointerId);
      fingers.set(event.pointerId, new Vector2(event.clientX, event.clientY));
      pressed = { x: event.clientX, y: event.clientY, moved: false };
      fling.set(0, 0);
    },
    { signal },
  );
  canvas.addEventListener(
    "pointermove",
    (event) => {
      if (!canvas.hasPointerCapture(event.pointerId)) {
        if (event.pointerType === "mouse") hover(pick(event).landmark?.place ?? null, event);
        return;
      }
      if (fingers.size === 2) {
        const before = pinch();
        fingers.get(event.pointerId)?.set(event.clientX, event.clientY);
        const after = pinch();
        pressed.moved = true;
        if (before.spread > 0) zoomBy(after.spread / before.spread);
        if (!walking && !(lastSection === 0 && zoom.page > 1)) {
          returning = false;
          spin((after.middle.x - before.middle.x) * TURN_PER_PIXEL, (after.middle.y - before.middle.y) * TURN_PER_PIXEL);
        }
        return;
      }
      // Measured here, because not every phone browser reports movementX for touch.
      const last = fingers.get(event.pointerId);
      const [dx, dy] = last ? [event.clientX - last.x, event.clientY - last.y] : [0, 0];
      last?.set(event.clientX, event.clientY);
      pressed.moved ||= Math.hypot(event.clientX - pressed.x, event.clientY - pressed.y) > DRAG_THRESHOLD;
      // On the page one finger always scrolls. Turning the planet with it would trap every swipe that is not quite straight.
      if (!pressed.moved || (event.pointerType !== "mouse" && !walking)) return;
      hover(null, event);
      if (walking) {
        // The view is grabbed and pulled, like a street map.
        walker.look(dx * -0.005);
        walkTilt = clamp(walkTilt + dy * 0.004, WALK_TILT.low, WALK_TILT.high);
        return;
      }
      returning = false;
      const limit = (pixels: number) => clamp(pixels * TURN_PER_PIXEL, -0.12, 0.12);
      fling.set(limit(dx), limit(dy));
      spin(fling.x, fling.y);
      wake();
    },
    { signal },
  );
  canvas.addEventListener(
    "pointerup",
    (event) => {
      if (pressed.moved) return;
      if (walking) {
        hover(null, event);
        return steer(event);
      }
      const place = pick(event).landmark?.place;
      if (!place) return;
      hover(null, event);
      onPick(place);
    },
    { signal },
  );
  // Two fingers belong to the planet, so the browser must not scroll or zoom the page with them.
  for (const type of ["touchstart", "touchmove"] as const) {
    canvas.addEventListener(type, (event) => event.touches.length > 1 && event.cancelable && event.preventDefault(), { signal, passive: false });
  }
  for (const type of ["pointerup", "pointercancel"] as const) canvas.addEventListener(type, (event) => fingers.delete(event.pointerId), { signal });
  let zoomedAt = 0;
  addEventListener(
    "wheel",
    (event) => {
      if (paused) return;
      const pinch = event.ctrlKey && event.target === canvas;
      if (event.ctrlKey && !pinch) return;
      // At the top of the page there is nothing to scroll up to, so forward zooms in. Back zooms out first, then scrolls the page.
      const onHero = scrollY < 2 && (event.deltaY < 0 || zoom.page > 1);
      // The rest of a swipe that ended the zoom should not throw the page down.
      const leftover = scrollY < 2 && event.timeStamp - zoomedAt < SWIPE_REST_MS;
      if (!walking && !pinch && !onHero && !leftover) return;
      event.preventDefault();
      if (onHero) zoomedAt = event.timeStamp;
      zoomBy(Math.exp(-event.deltaY * (pinch ? 0.01 : 0.0015)));
    },
    { signal, passive: false },
  );
  canvas.addEventListener("pointerleave", (event) => hover(null, event), { signal });

  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(root, { attributes: true, attributeFilter: ["class"] });
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  visibilityObserver.observe(canvas);

  resize();
  applyTheme();

  return {
    toggleRide,
    setPaused(next) {
      paused = next;
      keys.clear();
      wake();
    },
    setWalking(next) {
      walking = next;
      paused = false;
      keys.clear();
      walkTilt = WALK_TILT.start;
      zoom.walk = 1;
      if (next) walker.startAt(stations[Math.max(Math.round(shown.section) - 1, 0)]);
      else returning = true;
      status = { place: null, train: "far", nextStop: "" };
      wake();
    },
    stop() {
      cancelAnimationFrame(frame);
      visible = false;
      listeners.abort();
      themeObserver.disconnect();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      planet.scene.traverse((object) => {
        if (!(object instanceof Mesh)) return;
        object.geometry.dispose();
        const material = object.material as Material & { map?: Texture | null };
        material.map?.dispose();
        material.dispose();
      });
      renderer.dispose();
    },
  };
}
