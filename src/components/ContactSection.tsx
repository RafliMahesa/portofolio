import { FaLinkedin, FaGithub, FaMedium } from "react-icons/fa";
import { EnvelopeIcon } from "@heroicons/react/20/solid";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

export const socials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/muhammad-rafli-mahesa/",
    icon: FaLinkedin,
  },
  {
    name: "GitHub",
    href: "https://github.com/RafliMahesa",
    icon: FaGithub,
  },
  {
    name: "Medium",
    href: "https://medium.com/@mraflimahesa",
    icon: FaMedium,
  },
];

export default function ContactSection() {
  return (
    <footer id="contact" className="border-t border-zinc-200">
      <div className="mx-auto max-w-6xl px-6 pt-24 pb-10 md:pt-32">
        <Reveal>
          <SectionTitle>Let&apos;s connect</SectionTitle>
          <p className="mt-5 text-lg text-zinc-600">
            Open to work and collaboration.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:muhammadraflimahesa@gmail.com"
              className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-zinc-900 px-5 text-[15px] font-medium text-white transition hover:bg-zinc-700 active:scale-[0.98]"
            >
              <EnvelopeIcon className="size-[18px] shrink-0" aria-hidden="true" />
              <span className="[overflow-wrap:anywhere]">muhammadraflimahesa@<wbr />gmail.com</span>
            </a>

            {socials.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center gap-2 rounded-lg border border-zinc-200 px-4 text-[15px] font-medium text-zinc-900 transition hover:border-zinc-300 hover:bg-zinc-50 active:scale-[0.98]"
              >
                <Icon className="text-lg text-zinc-500" aria-hidden="true" />
                {name}
              </a>
            ))}
          </div>
        </Reveal>

        <div className="mt-20 flex flex-wrap justify-between gap-3 border-t border-zinc-200 pt-6 text-[13px] text-zinc-500">
          <p>© {new Date().getFullYear()} Muhammad Rafli Mahesa. All rights reserved.</p>
          <a href="#home" className="transition-colors hover:text-zinc-900">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
