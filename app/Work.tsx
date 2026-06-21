"use client";

import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import Image, { StaticImageData } from "next/image";
import crafty from "public/crafty.jpeg";
import artisan from "public/artisan.jpeg";
import dawak from "public/dawak.jpeg";
import mytrip from "public/mytrip.jpeg";
import Link from "next/link";

const projects: {
  number: string;
  name: string;
  desc: string;
  tags: string[];
  gradient: string;
  image: StaticImageData | string;
  imageAlt: string;
  hoverLabel: string;
  link: string;
}[] = [
  {
    number: "01",
    name: "Crafty",
    desc: "Your digital furniture store to browse, customize, and buy premium home decor easily.",
    tags: ["Mobile App", "UI Design", "E-Commerce"],
    gradient: "from-[#E8917A] to-[#C4623A]",
    image: crafty,
    imageAlt: "Crafty project screenshot",
    hoverLabel: "Explore Design",
    link: "https://www.behance.net/gallery/251442797/Furniture-App-(Crafty-Furniture)",
  },
  {
    number: "02",
    name: "Artisan",
    desc: "Your creative guide to mastering handmade crafts like embroidery and resin from scratch.",
    tags: ["Mobile App", "UI Design", "E-learning", "Homemade"],
    gradient: "from-[#B2CCB5] to-[#7A9E7E]",
    image: artisan,
    imageAlt: "Artisan project screenshot",
    hoverLabel: "Explore Design",
    link: "https://www.behance.net/gallery/249156181/Handmade-Courses-(Artisan)",
  },
  {
    number: "03",
    name: "Dawak",
    desc: "A smart e-pharmacy app for medicine ordering, alternatives, prescription saving, and direct pharmacist chat.",
    tags: ["Prototype", "Case study", "Mobile App", "Pharmacy App "],
    gradient: "from-[#F5E6DF] to-[#E8917A]",
    image: dawak,
    imageAlt: "Dawak project screenshot",
    hoverLabel: "Explore Design",
    link: "https://www.behance.net/gallery/249163783/Pharmacy-App-(Dawak)",
  },
  {
    number: "04",
    name: "My Trip",
    desc: "A safari booking platform for planning unforgettable wildlife adventures in Africa",
    tags: ["Website", "Prototype", "UI Design"],
    gradient: "from-[#7A9E7E] to-[#4A7A50]",
    image: mytrip,
    imageAlt: "My Trip project screenshot",
    hoverLabel: "Explore Design",
    link: "https://www.behance.net/gallery/249157889/Safari-Booking-(My-Trip)",
  },
];

const tagColor = (tag: string) =>
  ["Case Study", "UI Design", "Wireframes"].includes(tag)
    ? "bg-[#F5E6DF] text-[#C4623A]"
    : "bg-[#EAF0EA] text-[#7A9E7E]";

function ProjectCard({ p }: { p: (typeof projects)[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilt({ x: dy * -6, y: dx * 6 });
  };

  const handleMouseEnter = () => setHovered(true);

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
  };

  const isStaticImage = typeof p.image !== "string";

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: hovered
          ? `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(-8px)`
          : "perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)",
        transition: hovered
          ? "transform 0.1s ease-out, box-shadow 0.3s ease"
          : "transform 0.5s ease, box-shadow 0.5s ease",
        boxShadow: hovered
          ? "0 32px 64px -12px rgba(196,98,58,0.18), 0 0 0 1px rgba(196,98,58,0.08)"
          : "0 2px 12px rgba(0,0,0,0.04), 0 0 0 1px rgba(196,98,58,0.07)",
        willChange: "transform",
        isolation: "isolate",
        WebkitMaskImage: "-webkit-radial-gradient(white, white)",
      }}
      className="group relative h-[420px] overflow-hidden rounded-[2rem]"
    >
      {/* ─── FULL-BLEED IMAGE (always visible) ─── */}
      <div className="absolute inset-0">
        {isStaticImage ? (
          <Image
            src={p.image as StaticImageData}
            alt={p.imageAlt}
            fill
            className="object-cover"
            style={{
              transform: hovered ? "scale(1.05)" : "scale(1.0)",
              transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
            }}
          />
        ) : (
          <img
            src={p.image as string}
            alt={p.imageAlt}
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              transform: hovered ? "scale(1.05)" : "scale(1.0)",
              transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1)",
            }}
          />
        )}

        {/* Resting overlay — light scrim so content text is readable */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10"
          style={{
            opacity: hovered ? 0 : 1,
            transition: "opacity 0.4s ease",
          }}
        />

        {/* Hover overlay — darker for button legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"
          style={{
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.4s ease",
          }}
        />
      </div>

      {/* Corner arrow (resting) */}
      <div
        className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md"
        style={{
          opacity: hovered ? 0 : 1,
          transition: "opacity 0.2s ease",
        }}
      >
        <ArrowUpRight size={16} />
      </div>

      {/* Explore button — centered, hover only */}
      <div
        className="absolute inset-0 z-10 flex items-center justify-center"
        style={{
          opacity: hovered ? 1 : 0,
          transform: hovered ? "scale(1)" : "scale(0.85)",
          transition:
            "opacity 0.35s ease 0.1s, transform 0.35s cubic-bezier(0.34,1.56,0.64,1) 0.1s",
          pointerEvents: hovered ? "auto" : "none",
        }}
      >
        <Link
          href={p.link}
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-20 flex items-center gap-1.5 rounded-full bg-white/90 px-5 py-2.5 text-xs font-semibold tracking-wide text-[#C4623A] shadow-lg backdrop-blur-sm"
        >
          {p.hoverLabel}
          <ArrowUpRight size={13} />
        </Link>
      </div>

      {/* ─── CONTENT (resting state, pinned to bottom over image) ─── */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 p-6"
        style={{
          opacity: hovered ? 0 : 1,
          transition: "opacity 0.25s ease",
          pointerEvents: hovered ? "none" : "auto",
        }}
      >
        {/* Number tag + tags row */}
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/30 bg-white/15 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-widest text-white/70 backdrop-blur-sm">
            {p.number}
          </span>
          {p.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/20 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="font-serif text-2xl font-bold text-white">{p.name}</h3>

        {/* Description */}
        <p className="mt-2 text-sm leading-relaxed text-white/70">{p.desc}</p>
      </div>
    </div>
  );
}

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
            <ProjectCard key={p.number} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
