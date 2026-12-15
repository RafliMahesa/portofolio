import { contactLinks } from "../data/contact";
import ContactRow from "./ContactRow";

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-line px-6 pb-32 pt-24 min-[900px]:px-20">
      <div className="reveal flex flex-wrap items-start gap-x-12 gap-y-10">
        <div className="min-w-0 flex-[0_0_260px]">
          <h2 className="text-5xl font-medium leading-[1.15] tracking-[-0.02em]">Get in touch</h2>
          <p className="mt-4 text-2xl leading-snug text-muted">Open to work and collaboration.</p>
        </div>

        <ul className="min-w-0 flex-[999_1_400px]">
          {contactLinks.map((link) => (
            <ContactRow key={link.label} link={link} />
          ))}
        </ul>
      </div>
    </section>
  );
}
