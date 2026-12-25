"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import DetailsDialog from "./DetailsDialog";
import type { Place, Places } from "./landmarks";
import type { WalkStatus, World as RunningWorld } from "./startWorld";

const ALONE: WalkStatus = { place: null, train: "far", nextStop: "" };

function goTo(id: string) {
  document.getElementById(id)?.scrollIntoView();
  history.replaceState(history.state, "", `#${id}`);
}

const buttonStyle = "min-h-[48px] cursor-pointer rounded px-6 text-xl font-medium transition-colors duration-300";

/**
 * The planet that doubles as navigation. It stays behind the page and turns to the section being read, and visitors can walk on it.
 * The section links lead to the same places, so the canvas itself is hidden from screen readers.
 */
export default function World({ places, details }: { places: Places; details: Record<string, ReactNode> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const startRef = useRef<HTMLButtonElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<RunningWorld | null>(null);
  const [ready, setReady] = useState(false);
  const [walking, setWalking] = useState(false);
  const [{ place, train, nextStop }, setStatus] = useState(ALONE);
  const [reading, setReading] = useState<Place | null>(null);
  const stopMusicRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const label = labelRef.current;
    if (!canvas || !label) return;

    let cancelled = false;
    // Loaded after the page is up, so three.js never delays the text.
    import("./startWorld").then(({ startWorld }) => {
      if (cancelled) return;
      worldRef.current = startWorld(canvas, {
        places,
        onPick: ({ id }) => goTo(id),
        onStatus: setStatus,
        onHover: (place, x, y) => {
          label.style.opacity = place ? "1" : "0";
          if (!place) return;
          label.textContent = place.label;
          label.style.transform = `translate(${x}px, ${y}px) translate(-50%, -150%)`;
        },
      });
      setReady(worldRef.current !== null);
    });

    return () => {
      cancelled = true;
      worldRef.current?.stop();
      worldRef.current = null;
    };
  }, [places]);

  const stopMusic = useCallback(() => {
    stopMusicRef.current?.();
    stopMusicRef.current = null;
  }, []);
  useEffect(() => stopMusic, [stopMusic]);

  async function playMusic() {
    // Created inside the click, because browsers keep sound off until then.
    const context = new AudioContext();
    const cancel = () => void context.close();
    stopMusicRef.current = cancel;
    const { startMusic } = await import("./music");
    // Leaving while the tune was loading has already closed the context.
    if (stopMusicRef.current === cancel) stopMusicRef.current = startMusic(context);
  }

  // The class unlocks scrolling at once, so a jump right after leaving works.
  const leave = useCallback(() => {
    document.documentElement.classList.remove("walking");
    worldRef.current?.setWalking(false);
    setWalking(false);
    setStatus(ALONE);
    setReading(null);
    stopMusic();
  }, [stopMusic]);

  function start() {
    document.documentElement.classList.add("walking");
    worldRef.current?.setWalking(true);
    setWalking(true);
    void playMusic();
  }

  // The world holds still while someone reads, so the train does not leave with them on it.
  function read(place: Place | null) {
    worldRef.current?.setPaused(place !== null);
    setReading(place);
  }

  useEffect(() => {
    if (!walking) return;
    const opener = startRef.current;
    hudRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.code === "KeyM") return stopMusicRef.current ? stopMusic() : void playMusic();
      // Escape closes the details first. The browser takes care of that.
      if (event.key !== "Escape" || document.querySelector("dialog[open]")) return;
      leave();
      opener?.focus({ preventScroll: true });
    };
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element).closest('a[href^="#"]')) leave();
    };
    addEventListener("keydown", onKey);
    addEventListener("click", onClick, true);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("click", onClick, true);
    };
  }, [walking, leave, stopMusic]);

  return (
    <>
      <div aria-hidden="true" className="world">
        <canvas ref={canvasRef} className="block size-full cursor-grab active:cursor-grabbing" />
        <div
          ref={labelRef}
          className="pointer-events-none fixed left-0 top-0 z-10 whitespace-nowrap rounded bg-ink px-3 py-1.5 text-lg font-medium text-surface opacity-0 transition-opacity duration-200"
        />
      </div>

      <button
        ref={startRef}
        type="button"
        onClick={start}
        className={`${buttonStyle} self-start bg-ink text-surface hover:bg-accent ${ready ? "fade-in" : "invisible"}`}
      >
        Walk on the planet
      </button>

      {walking && (
        <div ref={hudRef} tabIndex={-1} role="region" aria-label="Walking on the planet" className="walk-hud fade-in">
          <button type="button" onClick={leave} className={`${buttonStyle} self-end border border-line bg-surface text-ink hover:text-accent`}>
            Back to the page
          </button>

          <div aria-live="polite" className="w-full max-w-[40rem] self-center rounded-lg border border-line bg-surface p-5 text-xl leading-snug">
            {place || train !== "far" ? (
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                <p className="min-w-0 flex-[1_1_16rem]">
                  <strong className="block text-2xl font-medium">{place?.label ?? (train === "riding" ? `Next stop: ${nextStop}` : "The data train")}</strong>
                  <span className="text-muted">{place?.note ?? (train === "riding" ? "Drag to look around." : "Rides past every section.")}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {train !== "far" && (
                    <button
                      type="button"
                      onClick={() => worldRef.current?.toggleRide()}
                      className={`${buttonStyle} border border-line bg-surface text-ink hover:text-accent`}
                    >
                      {train === "riding" ? "Get off" : "Ride the train"}
                    </button>
                  )}
                  {place && place.id !== "home" && (
                    <button type="button" onClick={() => read(place)} className={`${buttonStyle} bg-ink text-surface hover:bg-accent`}>
                      See details
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <p className="text-center text-muted">
                <span className="pointer-coarse:hidden">
                  Walk with the arrow keys or WASD, jump with Space. Push against a building to climb it. Drag to look around, scroll to zoom,
                  M to mute.
                </span>
                <span className="hidden pointer-coarse:inline">
                  Tap where you want to go, and tap a building twice to climb it. Drag to look around, pinch to zoom.
                </span>
              </p>
            )}
          </div>

          {reading && (
            <DetailsDialog title={reading.label} onClose={() => read(null)}>
              {details[reading.id]}
            </DetailsDialog>
          )}
        </div>
      )}
    </>
  );
}
