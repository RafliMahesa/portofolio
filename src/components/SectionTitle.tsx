export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="reveal mb-10 text-4xl min-[900px]:mb-16 min-[900px]:text-5xl font-medium !leading-[1.15] tracking-[-0.02em]">{children}</h2>;
}
