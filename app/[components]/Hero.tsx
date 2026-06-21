"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#FAF7F2]">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#E8917A]/10 blur-3xl" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center gap-12 px-6 pt-28 pb-12 md:px-10 lg:grid-cols-2 lg:px-16">
        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center animate-fade-up">
          {/* Badge */}
          <span className="mb-6 w-fit rounded-full border border-[#C4623A]/10 bg-[#F5E6DF] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C4623A] shadow-sm">
            Available for opportunities
          </span>

          {/* Heading */}
          <h1 className="font-serif text-5xl font-black leading-[0.95] text-[#1C1A16] sm:text-6xl md:text-7xl lg:text-8xl">
            Samia
            <br />
            <span className="text-[#C4623A]">Hany.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 font-serif text-xl italic text-[#8C7B6B] sm:text-2xl">
            UI/UX Designer
          </p>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#4A4640] sm:text-lg">
            I design digital experiences that feel intuitive, look beautiful,
            and solve real problems — transforming complexity into clarity with
            thoughtful and human-centered design.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Link
              href="#work"
              className="group flex items-center justify-center gap-2 rounded-full bg-[#C4623A] px-8 py-4 text-sm font-medium text-white shadow-lg shadow-[#C4623A]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#b65430]"
            >
              View My Work
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#contact"
              className="rounded-full border border-[#1C1A16]/15 bg-white/60 px-8 py-4 text-center text-sm font-medium text-[#1C1A16] backdrop-blur-sm transition-all duration-300 hover:border-[#C4623A] hover:text-[#C4623A] hover:shadow-md"
            >
              Let&apos;s Talk
            </Link>
          </div>

          {/* Small info */}
          <div className="mt-12 flex flex-wrap items-center gap-8">
            {[
              { num: "6", label: "Projects" },
              { num: "3+", label: "Tools" },
              { num: "∞", label: "Curiosity" },
            ].map(({ num, label }) => (
              <div key={label}>
                <p className="font-serif text-3xl font-bold text-[#C4623A]">
                  {num}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-[#8C7B6B]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="relative flex items-center justify-center lg:justify-end">
          {/* Decorative circles */}
          <div className="absolute h-72 w-72 rounded-full bg-[#E8917A]/15 blur-3xl" />
          <div className="absolute right-10 top-10 h-40 w-40 rounded-full bg-[#B2CCB5]/20 blur-2xl" />

          {/* Main Card */}
          <div className="relative z-10 flex h-[420px] w-[300px] items-center justify-center rounded-[2rem] rounded-b-[0.5rem] bg-gradient-to-br from-[#C4623A] via-[#E8917A] to-[#B2CCB5] shadow-[0_30px_80px_rgba(196,98,58,0.25)] transition-transform duration-500 hover:-translate-y-2 hover:rotate-1 sm:h-[500px] sm:w-[360px]">
            {/* Inner glow */}
            <div className="absolute inset-4 rounded-[1.8rem] border border-white/20 bg-white/5 backdrop-blur-sm" />

            {/* Initials */}
            <Image
              src="/lightlogo.png"
              alt="Logo"
              width={180}
              height={180}
              className="relative z-40 rounded-full transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Floating Card */}
          <div className="absolute -left-2 bottom-10 rounded-2xl border border-white/40 bg-white/70 px-5 py-4 shadow-xl backdrop-blur-xl sm:left-0">
            <p className="text-xs uppercase tracking-[0.2em] text-[#8C7B6B]">
              Focus
            </p>
            <p className="mt-1 font-medium text-[#1C1A16]">Clean & Human UI</p>
          </div>
        </div>
      </div>
    </section>
  );
}
