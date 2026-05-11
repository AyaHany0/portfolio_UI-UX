"use client";

import {
  Figma,
  PenTool,
  Image,
  Layers3,
  MonitorSmartphone,
  NotebookPen,
} from "lucide-react";

const skills = [
  { label: "UI Design", pct: 88 },
  { label: "User Research", pct: 80 },
  { label: "Prototyping", pct: 85 },
  { label: "Wireframing", pct: 90 },
  { label: "Design Systems", pct: 72 },
];

const tools = [
  {
    name: "Figma",
    icon: Figma,
    color: "text-[#C4623A]",
    bg: "bg-[#F5E6DF]",
  },
  {
    name: "Adobe XD",
    icon: MonitorSmartphone,
    color: "text-[#7A9E7E]",
    bg: "bg-[#EAF0EA]",
  },
  {
    name: "Illustrator",
    icon: PenTool,
    color: "text-[#C4623A]",
    bg: "bg-[#F5E6DF]",
  },
  {
    name: "Photoshop",
    icon: Image,
    color: "text-[#7A9E7E]",
    bg: "bg-[#EAF0EA]",
  },
  {
    name: "Maze Testing",
    icon: Layers3,
    color: "text-[#C4623A]",
    bg: "bg-[#F5E6DF]",
  },
  {
    name: "Notion",
    icon: NotebookPen,
    color: "text-[#7A9E7E]",
    bg: "bg-[#EAF0EA]",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#FAF7F2] px-6 py-20 md:px-10 lg:px-16 lg:py-28"
    >
      {/* Background glow */}
      <div className="absolute left-0 top-32 h-96 w-96 rounded-full bg-[#C4623A]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 rounded-[2.5rem] border border-white/40 bg-white/70 p-8 shadow-xl backdrop-blur-xl md:p-12 lg:grid-cols-2 lg:gap-20 lg:p-16">
        {/* LEFT SIDE — SKILLS */}
        <div>
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#C4623A]">
            What I Bring
          </span>

          <h2 className="font-serif text-4xl font-bold leading-tight text-[#1C1A16] sm:text-5xl lg:text-6xl">
            Skills &amp;
            <br />
            Expertise
          </h2>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-[#4A4640] sm:text-lg">
            A balance between visual creativity and user-centered thinking —
            crafting interfaces that are intuitive, elegant, and functional.
          </p>

          {/* Skill Bars */}
          <div className="mt-10 space-y-6">
            {skills.map(({ label, pct }) => (
              <div key={label}>
                {/* Labels */}
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#1C1A16]">
                    {label}
                  </span>

                  <span className="text-sm text-[#8C7B6B]">{pct}%</span>
                </div>

                {/* Bar */}
                <div className="h-2 overflow-hidden rounded-full bg-[#F5E6DF]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#C4623A] to-[#E8917A] transition-all duration-1000"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE — TOOLS */}
        <div>
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#C4623A]">
            Tools
          </span>

          <h2 className="font-serif text-4xl font-bold text-[#1C1A16] sm:text-5xl">
            My Toolkit
          </h2>

          <p className="mt-6 max-w-md text-base leading-relaxed text-[#4A4640] sm:text-lg">
            The tools I use to research, prototype, design, and refine seamless
            digital experiences.
          </p>

          {/* Tool Cards */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {tools.map(({ name, icon: Icon, color, bg }) => (
              <div
                key={name}
                className="group flex items-center gap-4 rounded-3xl border border-[#C4623A]/10 bg-[#FAF7F2]/70 px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg"
              >
                {/* Icon */}
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${bg} ${color} transition-all duration-300 group-hover:scale-110`}
                >
                  <Icon size={24} strokeWidth={2} />
                </div>

                {/* Name */}
                <div>
                  <p className="text-base font-semibold text-[#1C1A16]">
                    {name}
                  </p>

                  <p className="mt-1 text-sm text-[#8C7B6B]">
                    Design & workflow tool
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
