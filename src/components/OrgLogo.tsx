import Image from "next/image";
import type { Organization } from "../data/experience";

// Light-on-dark marks get a dark tile. The other logos are drawn for white pages, so they sit on a white tile in dark mode.
export default function OrgLogo({ organization }: { organization: Organization }) {
  const { src, width, height, tile } = organization.logo;
  const alt = `Logo of ${organization.name}`;

  if (tile) {
    return (
      <div className="mb-5 size-16 rounded-lg bg-[#111111] p-2 dark:ring-1 dark:ring-line">
        <Image src={src} width={width} height={height} alt={alt} className="size-full object-contain" />
      </div>
    );
  }

  return (
    <div className="mb-6 flex h-14 w-fit items-center rounded-lg dark:bg-white dark:p-1.5">
      <Image src={src} width={width} height={height} alt={alt} className="h-full w-auto max-w-[10.5rem] object-contain" />
    </div>
  );
}
