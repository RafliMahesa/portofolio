"use client";

import { useEffect, useState } from "react";

type SectionLink = { href: string; label: string };

// Marks the section being read. The band is a thin strip in the middle of the viewport, so only one section matches at a time.
export default function SectionNav({ links }: { links: SectionLink[] }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  return (
    <nav aria-label="Sections" className="flex flex-wrap gap-x-6 gap-y-3 text-xl min-[900px]:flex-col min-[900px]:gap-4 min-[900px]:text-2xl">
      {links.map((link, i) => {
        const isActive = active === link.href.slice(1);
        return (
          <a
            key={link.href}
            href={link.href}
            aria-current={isActive ? "location" : undefined}
            className={`fade-in stagger-${i + 2} transition-[color,transform] duration-500 ease-out hover:text-accent motion-reduce:transition-none min-[900px]:self-start ${
              isActive ? "text-ink min-[900px]:translate-x-3" : "text-muted"
            }`}
          >
            {link.label}
          </a>
        );
      })}
    </nav>
  );
}
