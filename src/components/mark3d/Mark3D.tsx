"use client";

import { useEffect, useRef } from "react";
import { startScene } from "./scene";

/** The logo as a solid object. Decorative: it follows the mouse and the scroll, and can be dragged around. */
export default function Mark3D({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    let stop = startScene(canvas);
    // Phones drop WebGL contexts in the background. Without preventDefault the browser never gives one back.
    const lost = (event: Event) => {
      event.preventDefault();
      stop?.();
    };
    const restored = () => {
      stop = startScene(canvas);
    };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);

    return () => {
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      stop?.();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`aspect-square cursor-grab touch-pan-y active:cursor-grabbing ${className}`} />;
}
