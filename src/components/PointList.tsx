import type { Point } from "../data/point";

// The bold lead carries the point on its own, so the list can be skimmed.
export default function PointList({ points, className = "" }: { points: Point[]; className?: string }) {
  return (
    <ul className={`flex list-disc flex-col pl-6 ${className}`}>
      {points.map(([lead, rest]) => (
        <li key={lead}>
          <strong className="font-semibold">{lead}</strong>
          {rest}
        </li>
      ))}
    </ul>
  );
}
