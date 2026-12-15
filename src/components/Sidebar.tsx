import LogoMark from "./LogoMark";

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

// Fixed to the left on wide screens, a plain block above the page on narrow ones.
export default function Sidebar() {
  return (
    <aside className="flex flex-col gap-8 px-6 py-8 min-[900px]:sticky min-[900px]:top-0 min-[900px]:h-dvh min-[900px]:w-80 min-[900px]:shrink-0 min-[900px]:justify-between min-[900px]:p-12">
      <a
        href="#home"
        aria-label="Muhammad Rafli Mahesa, back to top"
        className="flex flex-col gap-5 text-[28px] font-medium leading-[1.2] tracking-[-0.01em]"
      >
        <LogoMark className="size-12" />
        <span>
          Muhammad
          <br />
          Rafli Mahesa
        </span>
      </a>
      <nav aria-label="Sections" className="flex flex-wrap gap-x-6 gap-y-3 text-xl min-[900px]:flex-col min-[900px]:gap-4 min-[900px]:text-2xl">
        {links.map((link) => (
          <a key={link.href} href={link.href} className="hover:text-accent">
            {link.label}
          </a>
        ))}
      </nav>
    </aside>
  );
}
