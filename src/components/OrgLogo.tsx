import Image from "next/image";
import type { Organization } from "../data/experience";

export default function OrgLogo({ organization }: { organization: Organization }) {
  const { src, width, height, tile } = organization.logo;
  const alt = `Logo of ${organization.name}`;

  if (tile) {
    return (
      <div className="mb-5 size-16 rounded-lg bg-ink p-2">
        <Image src={src} width={width} height={height} alt={alt} className="size-full object-contain" />
      </div>
    );
  }

  return (
    <div className="mb-6 flex h-14 items-center">
      <Image src={src} width={width} height={height} alt={alt} className="h-14 w-auto max-w-[168px] object-contain" />
    </div>
  );
}
