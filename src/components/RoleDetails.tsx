import type { Role } from "../data/experience";
import PointList from "./PointList";
import Stack from "./Stack";

function RoleBody({ role }: { role: Role }) {
  return (
    <>
      <PointList points={role.points} className="max-w-[58ch] gap-3 text-xl leading-[1.55]" />
      <Stack items={role.stack} className="mt-5" />
    </>
  );
}

/** A role shown in full. */
export function OpenRole({ role }: { role: Role }) {
  return (
    <>
      <h4 className="mb-4 text-[1.375rem] font-medium leading-snug">{role.title}</h4>
      <RoleBody role={role} />
    </>
  );
}

/** One line per role, opened on demand. Used where an organization has several similar roles. */
export function CollapsedRole({ role }: { role: Role }) {
  return (
    <details className="role group border-b border-line">
      <summary className="flex min-h-[44px] cursor-pointer list-none items-center gap-4 py-4 transition-colors duration-300 hover:text-accent [&::-webkit-details-marker]:hidden">
        <h4 className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5 leading-snug">
          <span className="text-[1.375rem] font-medium">{role.title}</span>
          <span className="text-xl text-muted">{role.period}</span>
        </h4>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          aria-hidden="true"
          focusable="false"
          className="size-6 shrink-0 transition-transform duration-300 ease-out group-open:rotate-45 motion-reduce:transition-none"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </summary>
      <div className="pb-7 pt-1">
        <RoleBody role={role} />
      </div>
    </details>
  );
}
