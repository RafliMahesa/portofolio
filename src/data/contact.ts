import type { IconType } from "react-icons";
import { FaEnvelope, FaFileAlt, FaGithub, FaLinkedin, FaMedium } from "react-icons/fa";

export type ContactLink = {
  label: string;
  value: string;
  href: string;
  icon: IconType;
  // Opens in a new tab. The mailto link stays in the same tab.
  external?: boolean;
};

export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    value: "muhammadraflimahesa@gmail.com",
    href: "mailto:muhammadraflimahesa@gmail.com",
    icon: FaEnvelope,
  },
  {
    label: "LinkedIn",
    value: "in/muhammad-rafli-mahesa",
    href: "https://www.linkedin.com/in/muhammad-rafli-mahesa/",
    icon: FaLinkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "RafliMahesa",
    href: "https://github.com/RafliMahesa",
    icon: FaGithub,
    external: true,
  },
  {
    label: "Medium",
    value: "@mraflimahesa",
    href: "https://medium.com/@mraflimahesa",
    icon: FaMedium,
    external: true,
  },
  {
    label: "CV",
    value: "Open PDF",
    href: "/cv-muhammad-rafli-mahesa.pdf",
    icon: FaFileAlt,
    external: true,
  },
];
