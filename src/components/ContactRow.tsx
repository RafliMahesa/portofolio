import type { ContactLink } from "../data/contact";
import ArrowUpRight from "./ArrowUpRight";

export default function ContactRow({ link }: { link: ContactLink }) {
  const { label, value, href, icon: Icon, external } = link;

  return (
    <li className="rule border-t border-rule last:border-b">
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group flex items-center gap-4 py-6 transition-colors duration-300 hover:text-accent"
      >
        <span className="inline-flex w-[10.625rem] shrink-0 items-center gap-4 text-2xl font-medium">
          <Icon size="1.5rem" aria-hidden="true" className="shrink-0" />
          {label}
        </span>
        <span className="min-w-0 flex-1 break-words text-xl text-muted">{value}</span>
        <ArrowUpRight size={1.5} strokeWidth={1.8} />
      </a>
    </li>
  );
}
