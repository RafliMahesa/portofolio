import LogoMark from "./LogoMark";
import SectionNav from "./SectionNav";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

// Fixed to the left on wide screens, a plain block above the page on narrow ones.
export default function Sidebar() {
  return (
    <aside className="flex flex-col gap-8 px-6 py-8 min-[900px]:sticky min-[900px]:top-0 min-[900px]:h-dvh min-[900px]:w-64 min-[900px]:shrink-0 min-[900px]:justify-between min-[900px]:p-8">
      <a
        href="#home"
        aria-label="Muhammad Rafli Mahesa, back to top"
        className="fade-in stagger-1 flex flex-col gap-5 text-[1.5rem] font-medium leading-[1.2] tracking-[-0.01em]"
      >
        <LogoMark className="size-12" />
        <span>
          Muhammad
          <br />
          Rafli Mahesa
        </span>
      </a>
      <div className="flex flex-col gap-8">
        <SectionNav links={links} />
        <ThemeToggle />
      </div>
    </aside>
  );
}
