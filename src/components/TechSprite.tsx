import type { ReactElement, ReactNode } from "react";
import { tech } from "../lib/tech";

type IconRoot = ReactElement<{ attr: { viewBox?: string }; children?: ReactNode }>;

// Each logo is drawn once here and reused with <use>, so its path data ships once instead of once per place it appears.
// Calling a react-icons component returns its root element: attr holds the viewBox, children hold the paths.
const symbols = Object.entries(tech).map(([key, { icon }]) => {
  const root = icon({}) as unknown as IconRoot;
  return { key, viewBox: root.props.attr.viewBox ?? "0 0 24 24", paths: root.props.children };
});

export default function TechSprite() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      {symbols.map(({ key, viewBox, paths }) => (
        <symbol key={key} id={`tech-${key}`} viewBox={viewBox}>
          {paths}
        </symbol>
      ))}
    </svg>
  );
}
