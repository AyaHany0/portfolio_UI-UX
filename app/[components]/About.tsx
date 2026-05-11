import { Search, Sparkles, Zap, MessageCircle } from "lucide-react";

const cards = [
  {
    icon: Search,
    title: "Research First",
    desc: "User needs drive every design decision I make.",
  },
  {
    icon: Sparkles,
    title: "Visual Craft",
    desc: "Attention to every pixel, color, and space.",
  },
  {
    icon: Zap,
    title: "Fast Learner",
    desc: "New tools, new problems — I adapt quickly.",
  },
  {
    icon: MessageCircle,
    title: "Collaboration",
    desc: "Design is a team sport. I love cross-functional work.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#FAF7F2] px-6 py-20 md:px-10 lg:px-16 lg:py-28"
    >
      {/* Background glow */}
      <div className="absolute top-20 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-[#E8917A]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 rounded-[2.5rem] border border-white/40 bg-white/70 p-8 shadow-xl backdrop-blur-xl md:p-12 lg:grid-cols-2 lg:gap-20 lg:p-16">
        {/* LEFT CONTENT */}
        <div>
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#C4623A]">
            About Me
          </span>

          <h2 className="font-serif text-4xl font-bold leading-tight text-[#1C1A16] sm:text-5xl lg:text-6xl">
            Design with
            <br />
            purpose &amp; soul
          </h2>

          <div className="mt-8 space-y-5">
            <p className="text-base leading-relaxed text-[#4A4640] sm:text-lg">
              I&apos;m Samia, a UI/UX designer who believes that great design
              feels effortless. My process blends research-driven thinking with
              bold visual storytelling to create experiences that are both
              functional and emotionally engaging.
            </p>

            <p className="text-base leading-relaxed text-[#4A4640] sm:text-lg">
              Through academic and personal projects, I&apos;ve explored
              everything from onboarding systems to mobile-first experiences —
              always asking one simple question:
            </p>

            {/* Quote */}
            <div className="rounded-2xl border border-[#C4623A]/10 bg-[#FAF7F2] px-6 py-5">
              <p className="font-serif text-xl italic text-[#C4623A]">
                “Does this feel human?”
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT CARDS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {cards.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group rounded-3xl border border-[#C4623A]/10 bg-[#FAF7F2]/80 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#C4623A]/20 hover:bg-white hover:shadow-xl"
            >
              {/* Icon */}
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#C4623A]/10 text-[#C4623A] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#C4623A] group-hover:text-white">
                <Icon size={26} strokeWidth={2} />
              </div>

              {/* Title */}
              <h4 className="text-lg font-semibold text-[#1C1A16]">{title}</h4>

              {/* Description */}
              <p className="mt-3 text-sm leading-relaxed text-[#8C7B6B]">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
