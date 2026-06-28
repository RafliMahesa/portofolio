import { FaLinkedin, FaGithub, FaMedium, FaEnvelope } from "react-icons/fa";

export default function ContactSection() {
  const socials = [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/muhammad-rafli-mahesa/",
      icon: <FaLinkedin />,
    },
    {
      name: "GitHub",
      href: "https://github.com/RafliMahesa",
      icon: <FaGithub />,
    },
    {
      name: "Medium",
      href: "https://medium.com/@mraflimahesa",
      icon: <FaMedium />,
    },
  ];

  return (
    <footer
      id="contact"
      className="relative overflow-hidden px-6 py-10 text-center text-slate-300"
    >
      <div className="absolute inset-0 -z-10 bg-[#020617]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,rgba(148,163,184,0.12)_1px,transparent_0)] [background-size:56px_56px]" />

      <div className="mx-auto max-w-2xl">
        <h2 className="text-2xl font-extrabold tracking-tight text-white md:text-3xl">
          Let&apos;s{" "}
          <span className="bg-gradient-to-r from-cyan-300 to-cyan-500 bg-clip-text text-transparent">
            Connect
          </span>
        </h2>

        <p className="mt-2 text-sm text-slate-500 md:text-base">
          Open to work and collaboration.
        </p>

        <a
          href="mailto:muhammadraflimahesa@gmail.com"
          className="mx-auto mt-6 flex w-full max-w-md items-center justify-center gap-3 rounded-xl border border-cyan-400/40 bg-cyan-400/10 px-4 py-3 text-sm font-semibold text-cyan-300 transition hover:border-cyan-300/70 hover:bg-cyan-400/15 md:text-base"
        >
          <FaEnvelope className="shrink-0 text-lg" />
          <span className="break-all">muhammadraflimahesa@gmail.com</span>
        </a>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-sm font-semibold text-slate-400 transition hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <span className="text-lg transition group-hover:text-cyan-300">
                {social.icon}
              </span>
              <span>{social.name}</span>
            </a>
          ))}
        </div>

        <div className="mx-auto mt-8 h-px max-w-xs bg-slate-800" />

        <p className="mt-6 text-xs text-slate-600 md:text-sm">
          © {new Date().getFullYear()} Muhammad Rafli Mahesa. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}