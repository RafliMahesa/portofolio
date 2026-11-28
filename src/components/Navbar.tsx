'use client'

import Link from "next/link";
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Bars3Icon, XMarkIcon, MoonIcon, SunIcon } from '@heroicons/react/24/outline';

const links = [
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

function toggleTheme() {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.theme = dark ? "dark" : "light";
  } catch {}
}

export default function Navbar() {
  return (
    <Disclosure as="nav" className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white/85 backdrop-blur-md">
      {({ open, close }) => (
        <>
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex h-16 items-center justify-between gap-4">
              <Link href="#home" className="text-base font-semibold tracking-[-0.02em] text-zinc-900">
                Muhammad Rafli Mahesa
              </Link>

              <div className="flex items-center gap-1">
                <div className="mr-5 hidden items-center gap-7 text-sm sm:flex">
                  {links.map((link) => (
                    <Link key={link.href} href={link.href} className="text-zinc-600 transition-colors hover:text-zinc-900">
                      {link.label}
                    </Link>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label="Toggle dark mode"
                  className="inline-flex items-center justify-center rounded p-2 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
                >
                  {/* Both icons render; html.dark picks one, so server and client markup match. */}
                  <MoonIcon className="size-5 [.dark_&]:hidden" aria-hidden="true" />
                  <SunIcon className="hidden size-5 [.dark_&]:block" aria-hidden="true" />
                </button>

                <DisclosureButton className="-mr-2 inline-flex items-center justify-center rounded p-2 text-zinc-700 transition-colors hover:bg-zinc-100 sm:hidden">
                  <span className="sr-only">Open main menu</span>
                  {open ? (
                    <XMarkIcon className="block h-6 w-6" aria-hidden="true" />
                  ) : (
                    <Bars3Icon className="block h-6 w-6" aria-hidden="true" />
                  )}
                </DisclosureButton>
              </div>
            </div>
          </div>

          <DisclosurePanel className="border-t border-zinc-200 bg-white sm:hidden">
            <div className="px-6 py-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => close()}
                  className="block py-2.5 text-base font-medium text-zinc-700 transition-colors hover:text-zinc-900"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}
