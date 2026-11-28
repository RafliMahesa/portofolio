import Image from "next/image";
import { ArrowRightIcon } from "@heroicons/react/20/solid";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="mx-auto flex max-w-6xl flex-col-reverse items-start gap-10 px-6 pt-12 pb-20 md:flex-row md:items-center md:gap-16 md:pt-24 md:pb-28"
    >
      <div className="flex flex-1 flex-col items-start gap-7">
        <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl">
          Muhammad Rafli Mahesa
        </h1>

        <p className="max-w-[46ch] text-lg leading-relaxed text-zinc-600 md:text-[19px]">
          Computer Science graduate from Universitas Indonesia, interested in data engineering and software engineering.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href="#experience"
            className="group inline-flex h-11 items-center gap-2 rounded-lg bg-zinc-900 px-5 text-[15px] font-medium text-white transition hover:bg-zinc-700 active:scale-[0.98]"
          >
            View experience
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex h-11 items-center rounded-lg bg-zinc-100 px-5 text-[15px] font-medium text-zinc-900 transition hover:bg-zinc-200 active:scale-[0.98]"
          >
            Get in touch
          </a>
        </div>
      </div>

      <div className="w-40 shrink-0 sm:w-56 md:w-full md:max-w-sm md:flex-1">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-zinc-100">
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
