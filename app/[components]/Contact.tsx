"use client";

import { useState } from "react";
import { Send, Linkedin, Globe, Mail, ArrowUpRight } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) =>
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

  const handleSubmit = () => {
    // Connect your email service here
    alert("Message sent successfully ✦");

    setForm({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#FAF7F2] px-6 py-20 md:px-10 lg:px-16 lg:py-28"
    >
      {/* Background glow */}
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#C4623A]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-14 overflow-hidden rounded-[2.5rem] bg-[#1C1A16] p-8 shadow-2xl md:p-12 lg:grid-cols-2 lg:gap-20 lg:p-16">
        {/* LEFT SIDE */}
        <div className="flex flex-col justify-center">
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#E8917A]">
            Get in Touch
          </span>

          <h2 className="font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Let&apos;s create
            <br />
            something great.
          </h2>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-white/60 sm:text-lg">
            I&apos;m actively looking for opportunities to grow, collaborate,
            and craft meaningful digital experiences. If my work resonates with
            you, I&apos;d love to connect.
          </p>

          {/* Social Links */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            {[
              {
                label: "LinkedIn",
                href: "#",
                icon: Linkedin,
              },
              {
                label: "Behance",
                href: "#",
                icon: Globe,
              },
              {
                label: "samia@email.com",
                href: "mailto:samia@email.com",
                icon: Mail,
              },
            ].map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                className="group flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/70 backdrop-blur-sm transition-all duration-300 hover:border-[#E8917A]/30 hover:bg-white/10 hover:text-white"
              >
                <Icon
                  size={16}
                  className="text-[#E8917A] transition-transform duration-300 group-hover:scale-110"
                />

                <span>{label}</span>

                <ArrowUpRight
                  size={14}
                  className="opacity-60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ))}
          </div>

          {/* Decorative quote */}
          <div className="mt-14 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <p className="font-serif text-xl italic leading-relaxed text-white/80">
              “Design is not just how it looks —
              <span className="text-[#E8917A]"> it&apos;s how it feels.</span>”
            </p>
          </div>
        </div>

        {/* RIGHT SIDE — FORM */}
        <div className="relative">
          {/* Glass card */}
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl sm:p-8">
            <div className="mb-8">
              <h3 className="font-serif text-3xl font-bold text-white">
                Send a Message
              </h3>

              <p className="mt-2 text-sm text-white/50">
                I&apos;ll get back to you as soon as possible.
              </p>
            </div>

            <div className="space-y-5">
              {/* Name */}
              <div>
                <label className="mb-2 block text-sm text-white/70">
                  Your Name
                </label>

                <input
                  type="text"
                  name="name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:border-[#E8917A] focus:bg-white/10"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm text-white/70">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="john@email.com"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:border-[#E8917A] focus:bg-white/10"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm text-white/70">
                  Message
                </label>

                <textarea
                  name="message"
                  placeholder="Tell me about the opportunity..."
                  value={form.message}
                  onChange={handleChange}
                  rows={5}
                  className="w-full resize-none rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-sm text-white placeholder:text-white/30 outline-none transition-all duration-300 focus:border-[#E8917A] focus:bg-white/10"
                />
              </div>

              {/* Button */}
              <button
                onClick={handleSubmit}
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#C4623A] px-6 py-4 text-sm font-medium text-white shadow-lg shadow-[#C4623A]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#b65430]"
              >
                Send Message
                <Send
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
