import { useEffect, useRef, type ReactNode } from "react";

type DetailsDialogProps = { title: string; children: ReactNode; onClose: () => void };

/** The details of a place, on top of the planet. The browser closes it on Escape and returns the focus. */
export default function DetailsDialog({ title, children, onClose }: DetailsDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    // Effects run twice in development, and closing in between would report a close to the parent.
    if (!ref.current?.open) ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      // The dialog fills its box, so a click on the dialog itself is a click beside the content.
      onClick={(event) => event.target === event.currentTarget && ref.current?.close()}
      className="details-dialog"
    >
      <div className="flex max-h-full flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-3 min-[900px]:px-10">
          <h2 className="text-2xl font-medium leading-snug">{title}</h2>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="-mr-3 inline-flex min-h-[48px] cursor-pointer items-center rounded px-3 text-xl font-medium transition-colors duration-300 hover:text-accent"
          >
            Close
          </button>
        </div>
        <div className="details-body @container min-h-0 overflow-y-auto overscroll-contain px-6 py-8 min-[900px]:px-10">{children}</div>
      </div>
    </dialog>
  );
}
