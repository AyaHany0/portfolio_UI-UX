"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const links = ["About", "Work", "Skills", "Contact"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[#C4623A]/10 bg-[#FAF7F2]/80 backdrop-blur-xl shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10 lg:px-16">
        <div className="flex items-center gap-2">
          <Image
            src="/icon.png"
            alt="Logo"
            width={32}
            height={32}
            className="rounded-full hover:scale-105 transition-transform duration-300"
          />
          <Link href="/">
            <span className="font-serif text-2xl font-bold tracking-wide text-[#C4623A] transition hover:opacity-80">
              Samia Hany
            </span>
          </Link>
        </div>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link}>
              <Link
                href={`#${link.toLowerCase()}`}
                className="group relative text-sm font-medium uppercase tracking-[0.2em] text-[#4A4640] transition-colors duration-300 hover:text-[#C4623A]"
              >
                {link}

                {/* Animated underline */}
                <span className="absolute left-0 -bottom-1 h-[1.5px] w-0 bg-[#C4623A] transition-all duration-300 group-hover:w-full" />
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center justify-center rounded-full p-2 text-[#4A4640] transition hover:bg-[#C4623A]/10 md:hidden"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-5 border-t border-[#C4623A]/10 bg-[#FAF7F2]/95 px-6 py-6 backdrop-blur-xl">
          {links.map((link) => (
            <li key={link}>
              <Link
                href={`#${link.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="block text-sm font-medium uppercase tracking-[0.2em] text-[#4A4640] transition hover:text-[#C4623A]"
              >
                {link}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
