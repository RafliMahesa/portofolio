export default function HeroSection() {
  return (
    <section
      id="home"
      className="flex min-h-[60dvh] flex-col justify-center px-6 py-24 min-[900px]:min-h-dvh min-[900px]:px-20"
    >
      <h1 className="text-[clamp(2.5rem,4.8vw,4.25rem)] font-medium leading-[1.12] tracking-[-0.03em]">
        <span className="intro block">Data Engineer</span>{" "}
        <span className="intro intro-2 block text-muted">and Software Engineer</span>
      </h1>
    </section>
  );
}
