// The R mark used for the favicon (src/app/icon.svg), drawn from strokes so it stays sharp at any size.
// Colors follow the theme: dark tile on light pages, light tile on dark pages.
export default function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false" className={className}>
      <rect width="64" height="64" rx="14" className="fill-ink" />
      <path
        d="M22 47V17h13.5a8.5 8.5 0 0 1 0 17H22m13 0 9.5 13"
        strokeWidth="6"
        strokeLinejoin="miter"
        className="fill-none stroke-surface"
      />
    </svg>
  );
}
