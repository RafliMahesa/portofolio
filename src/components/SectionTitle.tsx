export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-[34px]">{children}</h2>
  );
}
