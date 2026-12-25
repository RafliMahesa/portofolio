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
          const { id } = entry.target;
          // Leaving a section clears it. Without this, scrolling back up to the hero keeps Experience marked.
          setActive((current) => (entry.isIntersecting ? id : current === id ? "" : current));
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [links]);

  return (
    <nav
      aria-label="Sections"
      className="bottom-bar fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-surface text-[1.0625rem] min-[900px]:static min-[900px]:flex-col min-[900px]:gap-4 min-[900px]:border-0 min-[900px]:text-2xl"
    >
      {links.map((link, i) => {
        const isActive = active === link.href.slice(1);
        return (
          <a
            key={link.href}
            href={link.href}
            aria-current={isActive ? "location" : undefined}
            className={`fade-in stagger-${i + 2} relative flex h-[52px] flex-auto items-center justify-center transition-[color,translate] duration-500 ease-out before:absolute before:inset-x-2 before:-top-px before:h-0.5 before:bg-ink before:transition-transform before:duration-500 hover:text-accent motion-reduce:transition-none min-[900px]:h-auto min-[900px]:self-start min-[900px]:before:hidden ${
              isActive ? "text-ink min-[900px]:translate-x-3" : "text-muted before:scale-x-0"
            }`}
          >
            {link.label}
          </a>
        );
      })}
    </nav>
  );
}
