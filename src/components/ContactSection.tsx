import { FaLinkedin, FaGithub, FaMedium } from "react-icons/fa";
import { ArrowDownTrayIcon, EnvelopeIcon } from "@heroicons/react/20/solid";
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
  const secondary =
    "inline-flex min-h-12 items-center gap-2 rounded-lg bg-zinc-800 px-4 text-[15px] font-medium text-white transition hover:bg-zinc-700 active:scale-[0.98]";

  return (
    <footer id="contact" className="bg-zinc-900 text-white">
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-10 md:pt-28">
        <SectionTitle>Get in touch</SectionTitle>
        <p className="mt-5 text-lg text-zinc-300">Open to work and collaboration.</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="mailto:muhammadraflimahesa@gmail.com"
            className="inline-flex min-h-12 items-center gap-2.5 rounded-lg bg-white px-5 text-[15px] font-medium text-zinc-900 transition hover:bg-zinc-200 active:scale-[0.98]"
          >
            <EnvelopeIcon className="size-[18px] shrink-0" aria-hidden="true" />
            <span className="[overflow-wrap:anywhere]">muhammadraflimahesa@<wbr />gmail.com</span>
          </a>

          <a href="/cv-muhammad-rafli-mahesa.pdf" download className={secondary}>
            <ArrowDownTrayIcon className="size-4" aria-hidden="true" />
            Download CV
          </a>

          {socials.map(({ name, href, icon: Icon }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" className={secondary}>
              <Icon className="text-lg" aria-hidden="true" />
              {name}
            </a>
          ))}
        </div>

        <div className="mt-20 flex flex-wrap justify-between gap-3 text-[13px] text-zinc-300">
          <p>© {new Date().getFullYear()} Muhammad Rafli Mahesa</p>
          <a href="#home" className="transition-colors hover:text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
