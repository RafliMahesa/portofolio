import Mark3D from "./mark3d/Mark3D";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="section-x relative flex flex-col justify-center gap-6 pb-16 pt-2 min-[900px]:min-h-dvh min-[900px]:py-24"
    >
      <h1 className="relative text-[clamp(2.25rem,4vw,5rem)] font-medium leading-[1.12] tracking-[-0.03em]">
        <span className="line block">
          <span>Data Engineer</span>
        </span>{" "}
        <span className="line block text-muted">
          <span>and Software Engineer</span>
        </span>
      </h1>
      {/* After the heading in the source, so the text paints first. On phones it is shown above it. */}
      <Mark3D className="order-first mx-auto w-full max-w-[24rem] min-[900px]:absolute min-[900px]:right-0 min-[900px]:top-1/2 min-[900px]:w-[34%] min-[1100px]:right-[2%] min-[1100px]:w-[38%] min-[900px]:max-w-[44rem] min-[900px]:-translate-y-1/2" />
    </section>
  );
}
