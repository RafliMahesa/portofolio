export default function HeroSection() {
  return (
    <section
      id="home"
      className="flex min-h-[60dvh] flex-col justify-center section-x py-24 min-[900px]:min-h-dvh"
    >
      <h1 className="text-[clamp(2.25rem,4vw,5rem)] font-medium leading-[1.12] tracking-[-0.03em]">
        <span className="line">
          <span>Data Engineer</span>
        </span>{" "}
        <span className="line text-muted">
          <span>and Software Engineer</span>
        </span>
      </h1>
    </section>
  );
}
