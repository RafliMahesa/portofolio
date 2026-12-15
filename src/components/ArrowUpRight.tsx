type ArrowUpRightProps = { size?: number; strokeWidth?: number };

// Nudges toward its corner when the parent link (class "group") is hovered.
export default function ArrowUpRight({ size = 1.125, strokeWidth = 2 }: ArrowUpRightProps) {
  return (
    <svg
      width={`${size}rem`}
      height={`${size}rem`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}
