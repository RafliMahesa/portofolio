import type { ComponentType } from "react";
import { FaLinkedin, FaGithub, FaMedium } from "react-icons/fa";
import { ArrowDownIcon, ArrowUpRightIcon, DocumentTextIcon, EnvelopeIcon } from "@heroicons/react/20/solid";
import SectionTitle from "./SectionTitle";

type ContactRow = {
  label: string;
  value: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  external?: boolean;
  download?: boolean;
};

const rows: ContactRow[] = [
  {
    label: "Email",
    value: "muhammadraflimahesa@gmail.com",
    href: "mailto:muhammadraflimahesa@gmail.com",
    icon: EnvelopeIcon,
  },
  {
    label: "LinkedIn",
    value: "in/muhammad-rafli-mahesa",
    href: "https://www.linkedin.com/in/muhammad-rafli-mahesa/",
    icon: FaLinkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "RafliMahesa",
    href: "https://github.com/RafliMahesa",
    icon: FaGithub,
    external: true,
  },
  {
    label: "Medium",
    value: "@mraflimahesa",
    href: "https://medium.com/@mraflimahesa",
    icon: FaMedium,
    external: true,
  },
  {
    label: "CV",
    value: "Download PDF",
    href: "/cv-muhammad-rafli-mahesa.pdf",
    icon: DocumentTextIcon,
    download: true,
  },
];

// An inverted band: in the dark theme these zinc classes resolve to a light background with dark ink.
export default function ContactSection() {
  return (
    <footer id="contact" className="bg-zinc-900 text-zinc-100">
      <div className="mx-auto max-w-6xl px-6 pt-20 pb-10 md:pt-28">
        <div className="flex flex-wrap items-start gap-x-16 gap-y-10">
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
            <SectionTitle>Get in touch</SectionTitle>
            <p className="text-lg leading-[1.6] text-zinc-300">Open to work and collaboration.</p>
          </div>

          <ul className="flex min-w-0 flex-[999_1_520px] flex-col border-b border-zinc-700">
            {rows.map(({ label, value, href, icon: Icon, external, download }) => (
              <li key={label} className="border-t border-zinc-700">
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  download={download || undefined}
                  className="group flex items-center gap-4 py-[18px]"
                >
                  <span className="inline-flex shrink-0 basis-28 items-center gap-3 font-medium sm:basis-35">
                    <Icon className="size-5 shrink-0 text-zinc-400" aria-hidden="true" />
                    <span className="underline-offset-4 group-hover:underline">{label}</span>
                  </span>
                  <span className="min-w-0 flex-1 text-zinc-300 [overflow-wrap:anywhere]">{value}</span>
                  {download ? (
                    <ArrowDownIcon
                      className="size-[18px] shrink-0 text-zinc-300 transition-transform duration-150 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <ArrowUpRightIcon
                      className="size-[18px] shrink-0 text-zinc-300 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-24 flex flex-wrap justify-between gap-3 text-sm text-zinc-300">
          <p>© {new Date().getFullYear()} Muhammad Rafli Mahesa</p>
          <a href="#home" className="transition-colors hover:text-zinc-100">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
