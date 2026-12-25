/**
 * Small screens: an opening at the top of a section with a view of the planet in it.
 * The view is part of the page, so it scrolls with the text instead of chasing it.
 */
export default function SkyGap() {
  return (
    <div className="sky-gap">
      <canvas aria-hidden="true" />
    </div>
  );
}
