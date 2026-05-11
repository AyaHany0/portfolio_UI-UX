"use client";

import { Heart, ArrowUp } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#FAF7F2] px-6 py-10 md:px-10 lg:px-16">
      {/* Top border glow */}
      <div className="absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#C4623A]/20 to-transparent" />

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 border-t border-[#C4623A]/10 pt-8 text-center md:flex-row md:text-left">
        {/* Left */}
        <div>
          <h3 className="font-serif text-2xl font-bold text-[#1C1A16]">
            Samia Hany
          </h3>

          <p className="mt-2 flex items-center justify-center gap-1 text-sm text-[#8C7B6B] md:justify-start">
            Designed with care
            <Heart size={14} className="fill-[#C4623A] text-[#C4623A]" />
          </p>
        </div>

        {/* Center */}
        <div className="text-sm text-[#8C7B6B]">
          © {new Date().getFullYear()} Samia Hany · All rights reserved.
        </div>

        {/* Right */}
        <Link
          href="#top"
          className="group flex items-center gap-2 rounded-full border border-[#C4623A]/10 bg-white/70 px-5 py-3 text-sm font-medium text-[#1C1A16] shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C4623A]/20 hover:text-[#C4623A]"
        >
          Back to top
          <ArrowUp
            size={16}
            className="transition-transform duration-300 group-hover:-translate-y-1"
          />
        </Link>
      </div>
    </footer>
  );
}
