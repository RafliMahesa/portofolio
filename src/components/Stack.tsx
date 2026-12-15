import { tech, type TechKey } from "../lib/tech";

type StackProps = {
  items: TechKey[];
  className?: string;
  iconSize?: number;
};

// Logos come from the sprite rendered once in TechSprite.
export default function Stack({ items, className = "", iconSize = 22 }: StackProps) {
  return (
    <ul className={`flex flex-wrap gap-x-7 gap-y-3 ${className}`}>
      {items.map((key) => (
        <li key={key} className="inline-flex items-center gap-2.5 text-xl leading-[1.4]">
          <svg
            width={iconSize}
            height={iconSize}
            fill="currentColor"
            stroke="currentColor"
            strokeWidth={0}
            aria-hidden="true"
            focusable="false"
            className="shrink-0"
          >
            <use href={`#tech-${key}`} />
          </svg>
          <span>{tech[key].name}</span>
        </li>
      ))}
    </ul>
  );
}
