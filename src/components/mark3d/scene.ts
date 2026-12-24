import { fragmentShader, vertexShader } from "./shader";

const REST_ANGLE = -0.55;
const INTRO_TURN = 2.4;
const EASE_RATE = 3.2;
const MAX_PIXELS = 900;
const SLOW_FRAME_MS = 34;

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return shader;
}

function createProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertexShader));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragmentShader));
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

function themeColor(name: string): [number, number, number] {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const value = parseInt(hex.slice(1), 16);
  return [((value >> 16) & 255) / 255, ((value >> 8) & 255) / 255, (value & 255) / 255];
}

/** Draws only while something moves, so an idle page costs nothing. Returns a cleanup, or null without WebGL. */
export function startScene(canvas: HTMLCanvasElement): (() => void) | null {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
  const program = gl && createProgram(gl);
  if (!gl || !program) return null;

  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const uniform = (name: string) => gl.getUniformLocation(program, name);
  const [uRes, uRot, uInk, uAccent] = ["uRes", "uRot", "uInk", "uAccent"].map(uniform);

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const current = { x: 0, y: still ? REST_ANGLE : REST_ANGLE - INTRO_TURN };
  const pointer = { x: 0, y: 0 };
  let dragged = 0;
  let frame = 0;
  let last = 0;
  let visible = true;
  let slowFrames = 0;
  let scale = 1;

  const target = () => ({
    x: pointer.y * 0.18,
    y: REST_ANGLE + pointer.x * 0.45 + dragged + (still ? 0 : (scrollY / innerHeight) * 1.6),
  });

  function draw(now: number) {
    frame = 0;
    slowFrames = now - last > SLOW_FRAME_MS ? slowFrames + 1 : 0;
    if (slowFrames > 5 && scale > 0.4) {
      scale *= 0.7;
      slowFrames = 0;
      resize();
    }

    const goal = target();
    const step = still ? 1 : 1 - Math.exp(-EASE_RATE * Math.min(Math.max(now - last, 0) / 1000, 0.05));
    last = now;
    current.x += (goal.x - current.x) * step;
    current.y += (goal.y - current.y) * step;

    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform1f(uRes, canvas.width);
    gl!.uniform2f(uRot, current.x, current.y);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);

    if (Math.abs(goal.x - current.x) + Math.abs(goal.y - current.y) > 0.0005) wake();
  }

  function wake() {
    if (frame || !visible) return;
    if (performance.now() - last > 100) last = performance.now();
    frame = requestAnimationFrame(draw);
  }

  function applyTheme() {
    gl!.uniform3f(uInk, ...themeColor("--ink"));
    gl!.uniform3f(uAccent, ...themeColor("--accent"));
    wake();
  }

  function resize() {
    // Twice the CSS size smooths the edges on ordinary screens too. scale drops on devices that cannot keep up.
    const size = Math.round(Math.min(canvas.clientWidth * 2, MAX_PIXELS) * scale);
    if (size > 0) canvas.width = canvas.height = size;
    wake();
  }

  const listeners = new AbortController();
  const { signal } = listeners;

  addEventListener("scroll", wake, { signal, passive: true });
  addEventListener(
    "pointermove",
    (event) => {
      if (event.pointerType !== "mouse" || still) return;
      pointer.x = (event.clientX / innerWidth) * 2 - 1;
      pointer.y = (event.clientY / innerHeight) * 2 - 1;
      wake();
    },
    { signal, passive: true },
  );
  canvas.addEventListener("pointerdown", (event) => canvas.setPointerCapture(event.pointerId), { signal });
  canvas.addEventListener(
    "pointermove",
    (event) => {
      if (!canvas.hasPointerCapture(event.pointerId)) return;
      dragged += (event.movementX / canvas.clientWidth) * Math.PI;
      wake();
    },
    { signal },
  );

  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    wake();
  });
  visibilityObserver.observe(canvas);

  resize();
  applyTheme();

  return () => {
    cancelAnimationFrame(frame);
    listeners.abort();
    themeObserver.disconnect();
    resizeObserver.disconnect();
    visibilityObserver.disconnect();
  };
}
