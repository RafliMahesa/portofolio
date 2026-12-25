import LogoMark from "./LogoMark";
import SectionNav from "./SectionNav";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

// Wide screens: a column fixed to the left. Phones: name and theme toggle on top, section links in a bar at the bottom.
export default function Sidebar() {
  return (
    <aside className="relative z-10 flex items-center justify-between gap-4 px-[max(1.5rem,env(safe-area-inset-left))] py-4 min-[900px]:sticky min-[900px]:top-0 min-[900px]:h-dvh min-[900px]:w-64 min-[900px]:shrink-0 min-[900px]:flex-col min-[900px]:items-start min-[900px]:border-r min-[900px]:border-line min-[900px]:bg-surface min-[900px]:p-8">
      <a
        href="#home"
        aria-label="Muhammad Rafli Mahesa, back to top"
        className="fade-in stagger-1 flex items-center gap-3 text-xl font-medium leading-[1.2] tracking-[-0.01em] min-[900px]:flex-col min-[900px]:items-start min-[900px]:gap-5 min-[900px]:text-[1.5rem]"
      >
        <LogoMark className="size-10 shrink-0 min-[900px]:size-12" />
        <span>
          Muhammad <br className="hidden min-[900px]:block" />
          Rafli Mahesa
        </span>
      </a>
      <ThemeToggle />
      <SectionNav links={links} />
    </aside>
  );
}
