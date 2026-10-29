import Image from "next/image";
import { ArrowRightIcon, ArrowDownTrayIcon } from "@heroicons/react/20/solid";
import { socials } from "./ContactSection";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 px-6 pt-12 pb-24 md:flex-row md:gap-16 md:pt-24 md:pb-32"
    >
      <div className="flex flex-1 flex-col items-center gap-7 text-center motion-safe:animate-fade-up md:items-start md:text-left">
        <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
          Muhammad Rafli Mahesa
        </h1>

        <p className="max-w-[36ch] text-lg leading-relaxed text-zinc-600 md:text-[19px]">
          Computer Science student with interests in Data Engineering and Software Engineering.
        </p>

        <div className="flex flex-wrap justify-center gap-3 md:justify-start">
          <a
            href="#experience"
            className="group inline-flex h-11 items-center gap-2 rounded-lg bg-zinc-900 px-5 text-[15px] font-medium text-white transition hover:bg-zinc-700 active:scale-[0.98]"
          >
            View experience
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex h-11 items-center rounded-lg border border-zinc-200 px-5 text-[15px] font-medium text-zinc-900 transition hover:border-zinc-300 hover:bg-zinc-50 active:scale-[0.98]"
          >
            Get in touch
          </a>
          <a
            href="/cv-muhammad-rafli-mahesa.pdf"
            download
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-zinc-200 px-5 text-[15px] font-medium text-zinc-900 transition hover:border-zinc-300 hover:bg-zinc-50 active:scale-[0.98]"
          >
            <ArrowDownTrayIcon className="size-4" aria-hidden="true" />
            Download CV
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-5 md:justify-start">
          {socials.map(({ name, href, icon: Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-zinc-600 transition-colors hover:text-zinc-900"
            >
              <Icon className="text-base" aria-hidden="true" />
              {name}
            </a>
          ))}
        </div>
      </div>

      <div className="w-40 shrink-0 motion-safe:animate-fade-up motion-safe:[animation-delay:100ms] sm:w-56 md:w-full md:max-w-sm md:flex-1">
        <div className="relative aspect-square overflow-hidden rounded-3xl border border-zinc-200 bg-zinc-100">
          <Image
            src="/foto-rafli.png"
            alt="Portrait of Muhammad Rafli Mahesa"
            fill
            sizes="(min-width: 768px) 384px, 224px"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
