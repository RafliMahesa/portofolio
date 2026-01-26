import { FaLinkedin, FaGithub, FaMedium, FaEnvelope } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-8 bg-slate-900 border-t border-slate-800 text-center">
         <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Let's Connect</h2>
          <div className="flex flex-wrap justify-center gap-8 md:gap-12 mt-10">
            <a href="https://www.linkedin.com/in/muhammad-rafli-mahesa/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 text-3xl"><FaLinkedin /></a>
            <a href="https://github.com/RafliMahesa" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white text-3xl"><FaGithub /></a>
            <a href="https://medium.com/@mraflimahesa" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white text-3xl"><FaMedium /></a>
            <a href="mailto:muhammadraflimahesa@gmail.com" className="text-slate-400 hover:text-red-500 text-3xl"><FaEnvelope /></a>
          </div>
        </div>
      </section>
  );
}