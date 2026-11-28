"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";

// Degrees of tilt across the whole photo, so at most 3° each way from flat.
const STRENGTH = 6;

export default function TiltPortrait() {
  const card = useRef<HTMLDivElement>(null);

  function tilt(e: PointerEvent<HTMLDivElement>) {
    // Mouse only, so scrolling past on a phone never wobbles the photo.
    if (e.pointerType !== "mouse" || !card.current) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width - 0.5;
    const y = (e.clientY - box.top) / box.height - 0.5;
    card.current.style.transform = `rotateX(${(-y * STRENGTH).toFixed(2)}deg) rotateY(${(x * STRENGTH).toFixed(2)}deg)`;
  }

  function reset() {
    if (card.current) card.current.style.transform = "";
  }

  return (
    <div onPointerMove={tilt} onPointerLeave={reset} className="perspective-[1200px]">
      <div ref={card} className="transition-transform duration-300 ease-out transform-3d motion-reduce:transition-none">
        <div className="relative aspect-[4/5] overflow-hidden rounded border border-zinc-200 bg-zinc-100">
          <Image
            src="/foto-rafli.png"
            alt="Portrait of Muhammad Rafli Mahesa"
            fill
            sizes="360px"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </div>
  );
}
