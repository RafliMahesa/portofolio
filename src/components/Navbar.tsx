'use client'

import Link from "next/link";
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react';
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

export default function Navbar() {
  const closeMenu = (close: () => void) => {
    close(); 
  };

  return (
    <Disclosure as="nav" className="w-full text-white bg-slate-950/80 backdrop-blur-md border-b border-slate-800 shadow-lg sticky top-0 z-50">
      {({ open, close }) => ( 
        <>
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center h-16">
              
              <Link href="#home" className="font-bold text-xl tracking-wider hover:text-cyan-400 transition">
                <span className="text-cyan-500">&lt;</span>
                Rafli
                <span className="text-cyan-500"> /&gt;</span>
              </Link>

              <div className="hidden sm:flex gap-8 font-medium text-sm">
                <Link href="#home" className="hover:text-cyan-400 transition">Home</Link>
                <Link href="#experience" className="hover:text-cyan-400 transition">Experience</Link>
                <Link href="#projects" className="hover:text-cyan-400 transition">Projects</Link>
                <Link href="#contact" className="hover:text-cyan-400 transition">Contact</Link>
              </div>

              <div className="flex items-center sm:hidden">
                <DisclosureButton className="inline-flex items-center justify-center p-2 rounded-md hover:bg-white/10 text-cyan-500">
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
          <DisclosurePanel className="sm:hidden bg-slate-900 border-b border-slate-800">
            <div className="space-y-1 px-4 pb-4 pt-2">
              <a href="#home" onClick={() => closeMenu(close)} className="block py-2 text-base font-medium hover:text-cyan-400">Home</a>
              <a href="#experience" onClick={() => closeMenu(close)} className="block py-2 text-base font-medium hover:text-cyan-400">Experience</a>
              <a href="#projects" onClick={() => closeMenu(close)} className="block py-2 text-base font-medium hover:text-cyan-400">Projects</a>
              <a href="#contact" onClick={() => closeMenu(close)} className="block py-2 text-base font-medium hover:text-cyan-400">Contact</a>
            </div>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}