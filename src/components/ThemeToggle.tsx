"use client";

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.theme = dark ? "dark" : "light";
  } catch {
    // Storage can be blocked. The theme still switches, it just is not remembered.
  }
}

const iconProps = {
  width: "1.5rem",
  height: "1.5rem",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
} as const;

// Both icons and both labels are rendered and CSS shows one, so server and client markup always match.
// Moon on a light page (switch to dark), sun on a dark page (switch to light).
export default function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="fade-in stagger-2 -mr-2.5 inline-flex size-[44px] items-center justify-center rounded-lg min-[900px]:absolute min-[900px]:right-6 min-[900px]:top-8.5 min-[900px]:mr-0 text-muted transition-colors duration-300 hover:text-accent"
    >
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:inline">Switch to light mode</span>
      <svg {...iconProps} className="dark:hidden">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      <svg {...iconProps} className="hidden dark:block">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
      </svg>
    </button>
  );
}
