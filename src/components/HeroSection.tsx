import { ArrowRightIcon } from "@heroicons/react/20/solid";
import TiltPortrait from "./TiltPortrait";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-16 gap-y-12 px-6 pt-16 pb-24 md:pt-30 md:pb-32"
    >
      <div className="flex min-w-0 flex-[1_1_480px] animate-fade-up flex-col items-start gap-7 motion-reduce:animate-none">
        <h1 className="text-[clamp(3rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance">
          Muhammad Rafli Mahesa
        </h1>

        <p className="max-w-[46ch] text-lg leading-[1.6] text-zinc-600 md:text-[19px]">
          Computer Science graduate from Universitas Indonesia, interested in data engineering and software engineering.
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href="#experience"
            className="group inline-flex h-11 items-center gap-2 rounded bg-zinc-900 px-5 text-[15px] font-medium text-white transition hover:bg-zinc-700 active:scale-[0.98]"
          >
            View experience
            <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="text-[15px] font-medium text-zinc-900 underline decoration-zinc-500 decoration-1 underline-offset-[5px] transition-colors hover:decoration-zinc-900"
          >
            Get in touch
          </a>
        </div>
      </div>

      <div className="min-w-0 flex-[0_1_360px]">
        <TiltPortrait />
      </div>
    </section>
  );
}
