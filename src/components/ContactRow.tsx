import type { ContactLink } from "../data/contact";
import ArrowUpRight from "./ArrowUpRight";

export default function ContactRow({ link }: { link: ContactLink }) {
  const { label, value, href, icon: Icon, external } = link;

  return (
    <li className="rule border-t border-rule last:border-b">
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 py-5 transition-colors duration-300 hover:text-accent min-[900px]:grid-cols-[auto_8.125rem_1fr_auto] min-[900px]:py-6"
      >
        <Icon size="1.5rem" aria-hidden="true" className="shrink-0" />
        <span className="text-2xl font-medium">{label}</span>
        {/* On phones the value gets its own full-width line, sized so the email address never breaks. */}
        <span className="col-span-2 col-start-2 row-start-2 break-words text-[min(1.25rem,4vw)] text-muted min-[900px]:col-auto min-[900px]:row-auto">
          {value}
        </span>
        <span className="col-start-3 row-start-1 min-[900px]:col-auto min-[900px]:row-auto">
          <ArrowUpRight size={1.5} strokeWidth={1.8} />
        </span>
      </a>
    </li>
  );
}
