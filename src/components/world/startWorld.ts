import {
  MathUtils, Mesh, PCFSoftShadowMap, PerspectiveCamera, Quaternion, Raycaster, Texture, Vector2, Vector3, WebGLRenderer, type Material,
} from "three";
import type { Place, Places } from "./landmarks";
import { clamp, easeOut, lerp, smooth } from "./math";
import { findGapViews, frameInGap, isOnScreen, shareOnScreen, type GapView } from "./gapViews";
import { NO_TEXT, createPageReader, frameFor, isWide, middleOfPage } from "./pageView";
import { createPlanet, poseAt } from "./planet";
import { RADIUS, stations } from "./terrain";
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

export type World = { stop: () => void; setWalking: (walking: boolean) => void; toggleRide: () => void };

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
  const gapViews = findGapViews();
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
  const fling = new Vector2();
  let returning = false;
  let lastSection = 0;
  let walking = false;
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

  const spin = (which: Quaternion, x: number, y: number) => {
    which.premultiply(turn.setFromAxisAngle(UP, x)).premultiply(turn.setFromAxisAngle(RIGHT, y)).normalize();
  };

  function zoomBy(factor: number) {
    const mode = walking ? "walk" : "page";
    const [least, most] = ZOOM[mode];
    zoom[mode] = clamp(zoom[mode] * factor, least, most);
    wake();
  }

  function updateFree(section: number, ease: number) {
    // A turn made in one section is undone on the way to the next, so every station still faces the reader.
    if (Math.round(section) !== lastSection) [returning, lastSection] = [true, Math.round(section)];
    if (canvas.matches(":active")) return;
    spin(free, fling.x, fling.y);
    fling.multiplyScalar(0.94);
    if (!returning) return;
    free.slerp(none, ease);
    if (free.angleTo(none) < 0.01) returning = false;
  }

  /** Points the camera so that the planet gets the given size and place in a picture of width by height. */
  function aim({ width, height, radius, x, y, tilt }: { width: number; height: number; radius: number; x: number; y: number; tilt: number }, walk: number) {
    const distance = (RADIUS * height) / (2 * Math.tan(MathUtils.degToRad(FIELD_OF_VIEW / 2)) * radius);
    walkTarget.copy(WALK_TARGET).setY(WALK_TARGET.y + rise);
    walkCamera.set(0, Math.sin(walkTilt), Math.cos(walkTilt)).multiplyScalar(WALK_DISTANCE / shown.walkZoom).add(walkTarget);
    camera.aspect = width / height;
    camera.position.set(0, Math.sin(tilt) * distance + shown.y * 0.15, Math.cos(tilt) * distance).lerp(walkCamera, walk);
    camera.lookAt(new Vector3().lerp(walkTarget, walk));
    // On small screens the card is tall, so the figure stands higher up.
    const lift = isWide() ? 0 : height * 0.13;
    camera.setViewOffset(width, height, lerp(width / 2 - x, width / 2 - middleOfPage(width), walk), lerp(height / 2 - y, lift, walk), width, height);
  }

  /** The turn that lets the planet spin into place when the page opens. */
  const arrival = () => (1 - easeOut(age / 2.6)) * -2.6;

  /** Sets up the planet and the camera for one of the views in the page. */
  function stageGap(view: GapView, ease: number) {
    const { section } = view;
    poseAt(section, pose).premultiply(turn.setFromAxisAngle(UP, section === 0 ? arrival() : 0)).premultiply(view.free);
    planet.update({ orientation: pose, focused: "", hovered: "", time, age, textEdge: NO_TEXT, topOnly: section === 0 ? 0 : 1 }, ease);
    const frame = frameInGap(view, shown.zoom);
    aim(frame, 0);
    return frame;
  }

  /** Draws every view that is on screen. Returns false when there was nothing to draw. */
  function drawGaps(ease: number) {
    const views = gapViews.filter(isOnScreen);
    const ratio = renderer.getPixelRatio();
    renderer.setScissorTest(true);
    for (const view of views) {
      const { canvas: target, context } = view;
      const frame = stageGap(view, ease);
      renderer.setViewport(0, 0, frame.width, frame.height);
      renderer.setScissor(0, 0, frame.width, frame.height);
      renderer.render(planet.scene, camera);

      const [w, h] = [Math.floor(frame.width * ratio), Math.floor(frame.height * ratio)];
      if (target.width !== w || target.height !== h) [target.width, target.height] = [w, h];
      else context.clearRect(0, 0, w, h);
      context.drawImage(canvas, 0, canvas.height - h, w, h, 0, 0, w, h);
    }
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, width, height);
    return views.length > 0;
  }

  /** The view that shows most. Its section is where a walk starts. */
  const mainGap = () => gapViews.reduce((best, view) => (shareOnScreen(view) > shareOnScreen(best) ? view : best), gapViews[0]);

  let fullScreen = true;
  /** Small screens: the big canvas is for walking only. The page has its own views. */
  function showFullScreen(next: boolean) {
    if (next === fullScreen) return;
    fullScreen = next;
    canvas.style.visibility = next ? "" : "hidden";
    // The veil is for text beside the planet, which only wide screens have.
    if (!next) canvas.parentElement!.style.setProperty("--veil", "0");
    for (const view of gapViews) view.canvas.style.visibility = next ? "hidden" : "";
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
    const wide = isWide();
    const gap = wide ? null : mainGap();
    const { section, focused, veil } = gap ? { section: gap.section, focused: "", veil: 0 } : readPage();
    shown.section = gap ? section : lerp(shown.section, section, ease);
    shown.x = lerp(shown.x, mouse.x, ease);
    shown.y = lerp(shown.y, mouse.y, ease);
    shown.walk = clamp(shown.walk + (walking ? 1 : -1) * (still ? 1 : seconds / 1.3), 0, 1);
    shown.lean = lerp(shown.lean, planet.landmarks.find(({ place }) => place.id === focused)?.turn ?? 0, ease);
    shown.zoom = lerp(shown.zoom, zoom.page, ease);
    shown.walkZoom = lerp(shown.walkZoom, zoom.walk, ease);
    const walk = smooth(0, 1, shown.walk);
    // A planet zoomed in on the hero grows behind the headline.
    const covering = smooth(1.05, 1.6, shown.zoom) * (gap ? 1 : 1 - smooth(0, 0.5, shown.section));
    root.style.setProperty("--zoomed", String(covering));

    showFullScreen(wide || shown.walk > 0);
    if (!fullScreen) {
      const [hero] = gapViews;
      if (!still) spin(hero.free, seconds * 0.12, 0);
      if (!isOnScreen(hero)) zoom.page = 1;
      planet.train.drive(still ? 0 : seconds, age, null, false);
      if (drawGaps(ease) && !still) wake();
      return;
    }

    updateFree(section, ease);
    poseAt(shown.section, pose).premultiply(turn.setFromAxisAngle(UP, shown.lean + shown.x * 0.12 + arrival()));
    pose.premultiply(gap ? gap.free : free);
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

    const shot = gap ? frameInGap(gap, shown.zoom) : frameFor(shown.section, width, height, shown.zoom);
    const corner = gap?.canvas.getBoundingClientRect() ?? { left: 0, top: 0 };
    aim({ ...shot, width, height, x: shot.x + corner.left, y: shot.y + corner.top }, walk);
    const textEdge = "textEdge" in shot && walk < 0.05 ? ((shot.textEdge - shot.x) * RADIUS) / shot.radius : NO_TEXT;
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
    // The headline runs wider than the text further down, so the veil has to reach further too.
    canvas.parentElement!.style.setProperty("--veil-end", covering > 0 ? "max(74vw, var(--text-end))" : "var(--text-end)");
    canvas.parentElement!.style.setProperty("--veil", String(Math.max(veil, wide ? covering : 0) * (1 - walk)));
    renderer.render(planet.scene, camera);
    reportStatus();
    if (!still || walking) wake();
  }

  function wake() {
    if (!frame && visible) frame = requestAnimationFrame(draw);
  }

  function resize() {
    [width, height] = [canvas.clientWidth, canvas.clientHeight];
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2) * quality);
    renderer.setSize(width, height, false);
    wake();
  }

  function applyTheme() {
    planet.setTheme(root.classList.contains("dark"));
    wake();
  }

  /** What the pointer is on: a landmark, or a bare spot on the ground given as a direction on the planet. */
  function pick(event: PointerEvent, surface: HTMLCanvasElement) {
    const view = gapViews.find((view) => view.canvas === surface);
    if (view) stageGap(view, 0);
    camera.updateMatrixWorld();
    const box = surface.getBoundingClientRect();
    raycaster.setFromCamera(new Vector2(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2), camera);
    const { origin, direction } = raycaster.ray;
    const toCentre = -origin.dot(direction);
    const missSquared = origin.lengthSq() - toCentre ** 2;
    const crust = missSquared < RADIUS ** 2 ? toCentre - Math.sqrt(RADIUS ** 2 - missSquared) : Infinity;

    const [hit] = raycaster.intersectObjects(planet.landmarks.map(({ object }) => object));
    // The planet itself can be in the way.
    const landmark = hit && hit.distance < crust + 0.15 ? planet.landmarks.find(({ object }) => object.getObjectById(hit.object.id)) : undefined;
    const ground =
      crust < Infinity
        ? raycaster.ray.at(crust, new Vector3()).applyQuaternion(planet.body.quaternion.clone().invert()).normalize()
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
    const { landmark, ground } = pick(event, canvas);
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
      if (!walking || event.ctrlKey || event.metaKey || event.altKey) return;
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
  for (const surface of [canvas, ...gapViews.map((view) => view.canvas)]) {
    const own = gapViews.find((view) => view.canvas === surface)?.free ?? free;
    surface.addEventListener(
      "pointerdown",
      (event) => {
        surface.setPointerCapture(event.pointerId);
        fingers.set(event.pointerId, new Vector2(event.clientX, event.clientY));
        pressed = { x: event.clientX, y: event.clientY, moved: false };
        fling.set(0, 0);
      },
      { signal },
    );
    surface.addEventListener(
      "pointermove",
      (event) => {
        if (!surface.hasPointerCapture(event.pointerId)) {
          if (event.pointerType === "mouse") hover(pick(event, surface).landmark?.place ?? null, event);
          return;
        }
        if (fingers.size === 2) {
          const before = pinch();
          fingers.get(event.pointerId)?.set(event.clientX, event.clientY);
          const after = pinch();
          pressed.moved = true;
          if (before.spread > 0) zoomBy(after.spread / before.spread);
          if (!walking) {
            returning = false;
            spin(own, (after.middle.x - before.middle.x) * TURN_PER_PIXEL, (after.middle.y - before.middle.y) * TURN_PER_PIXEL);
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
        spin(own, fling.x, fling.y);
        wake();
      },
      { signal },
    );
    surface.addEventListener(
      "pointerup",
      (event) => {
        if (pressed.moved) return;
        if (walking) {
          hover(null, event);
          return steer(event);
        }
        const place = pick(event, surface).landmark?.place;
        if (!place) return;
        hover(null, event);
        onPick(place);
      },
      { signal },
    );
    // Two fingers belong to the planet, so the browser must not scroll or zoom the page with them.
    for (const type of ["touchstart", "touchmove"] as const) {
      surface.addEventListener(type, (event) => event.touches.length > 1 && event.cancelable && event.preventDefault(), { signal, passive: false });
    }
    for (const type of ["pointerup", "pointercancel"] as const) surface.addEventListener(type, (event) => fingers.delete(event.pointerId), { signal });
    surface.addEventListener("pointerleave", (event) => hover(null, event), { signal });
  }
  let zoomedAt = 0;
  addEventListener(
    "wheel",
    (event) => {
      const pinch = event.ctrlKey && event.target instanceof HTMLCanvasElement;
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
    setWalking(next) {
      walking = next;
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
      root.style.removeProperty("--zoomed");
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
