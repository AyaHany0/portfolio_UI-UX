"use client";

import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "HealthTrack App",
    desc: "Redesigning a fitness tracker to reduce friction and increase daily engagement.",
    tags: ["Case Study", "Mobile App"],
    gradient: "from-[#E8917A] to-[#C4623A]",
  },
  {
    number: "02",
    name: "EduPortal Dashboard",
    desc: "A student learning dashboard with personalized course flows and progress tracking.",
    tags: ["Prototype", "Web"],
    gradient: "from-[#B2CCB5] to-[#7A9E7E]",
  },
  {
    number: "03",
    name: "Bloom — Plant Store",
    desc: "An earthy, minimal e-commerce experience for an online plant shop.",
    tags: ["UI Design", "E-commerce"],
    gradient: "from-[#F5E6DF] to-[#E8917A]",
  },
  {
    number: "04",
    name: "Wayfinder — Travel App",
    desc: "Trip planning made simple — wireframes to high-fidelity for a travel companion app.",
    tags: ["Wireframes", "Mobile"],
    gradient: "from-[#7A9E7E] to-[#4A7A50]",
  },
  {
    number: "05",
    name: "Noor — Community App",
    desc: "A safe social space for Arabic-speaking women — full UX research and UI design.",
    tags: ["Case Study", "Social"],
    gradient: "from-[#C4623A] to-[#8C3A1A]",
  },
  {
    number: "06",
    name: "Café Zeina — Brand UI",
    desc: "A cozy café's digital identity: menu app design and brand UI system.",
    tags: ["UI Design", "Branding"],
    gradient: "from-[#EAF0EA] to-[#B2CCB5]",
  },
];

const tagColor = (tag: string) =>
  ["Case Study", "UI Design", "Wireframes"].includes(tag)
    ? "bg-[#F5E6DF] text-[#C4623A]"
    : "bg-[#EAF0EA] text-[#7A9E7E]";

export default function Work() {
  return (
    <section
      id="work"
      className="relative overflow-hidden bg-[#FAF7F2] px-6 py-20 md:px-10 lg:px-16 lg:py-28"
    >
      {/* Background glow */}
      <div className="absolute right-0 top-20 h-96 w-96 rounded-full bg-[#E8917A]/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.25em] text-[#C4623A]">
              Selected Work
            </span>

            <h2 className="font-serif text-4xl font-bold text-[#1C1A16] sm:text-5xl lg:text-6xl">
              Featured Projects
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#4A4640] sm:text-base lg:text-right">
            Student and concept projects exploring research, interaction, and
            visual storytelling — from wireframes to polished interfaces.
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((p) => (
            <div
              key={p.number}
              className="group overflow-hidden rounded-[2rem] border border-[#C4623A]/10 bg-white/70 shadow-sm backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#C4623A]/10"
            >
              {/* Thumbnail */}
              <div
                className={`relative flex h-56 items-center justify-center overflow-hidden bg-gradient-to-br ${p.gradient}`}
              >
                {/* Decorative glow */}
                <div className="absolute h-40 w-40 rounded-full bg-white/10 blur-2xl" />

                {/* Number */}
                <span className="relative font-serif text-6xl font-black tracking-tight text-white/20 transition-transform duration-500 group-hover:scale-110">
                  {p.number}
                </span>

                {/* Floating arrow */}
                <div className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight size={18} />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Tags */}
                <div className="mb-4 flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] ${tagColor(
                        tag,
                      )}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title */}
                <h3 className="font-serif text-2xl font-bold text-[#1C1A16] transition-colors duration-300 group-hover:text-[#C4623A]">
                  {p.name}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-relaxed text-[#8C7B6B]">
                  {p.desc}
                </p>

                {/* Bottom link */}
                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#C4623A] opacity-0 transition-all duration-300 group-hover:opacity-100">
                  View Project
                  <ArrowUpRight size={16} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
