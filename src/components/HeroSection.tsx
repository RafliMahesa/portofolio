import World from "./world/World";
import { placeDetails } from "./world/placeDetails";
import { places } from "./world/places";

export default function HeroSection() {
  return (
    <section id="home" className="section-x relative flex flex-col justify-center gap-6 pb-8 min-[900px]:min-h-dvh min-[900px]:py-24">
      <div className="sky-gap" />
      <h1 className="text-[clamp(1.5rem,7.8vw,3.25rem)] font-medium leading-[1.12] tracking-[-0.03em] min-[900px]:w-max min-[900px]:text-[3.6vw] min-[1280px]:text-[min(4.2vw,6rem)]">
        <span className="line block">
          <span>Data Engineer</span>
        </span>{" "}
        <span className="line block text-muted">
          <span>and Software Engineer</span>
        </span>
      </h1>
      <World places={places} details={placeDetails} />
    </section>
  );
}
