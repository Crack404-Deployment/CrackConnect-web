"use client";

import { motion } from "framer-motion";
import { MessageSquare, CheckSquare, Users, ArrowUpRight } from "lucide-react";

const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

const BENEFITS = [
  {
    number: "01",
    title: "Communicate",
    description: "Keep team conversations organized.",
    icon: MessageSquare,
    accent: "Channels & threads",
  },
  {
    number: "02",
    title: "Organize",
    description: "Manage tasks and team activities.",
    icon: CheckSquare,
    accent: "Tasks & milestones",
  },
  {
    number: "03",
    title: "Collaborate",
    description: "Bring your team together.",
    icon: Users,
    accent: "Shared workspace",
  },
];

export default function Introduction() {
  return (
    <section
      id="introduction"
      className="relative overflow-hidden bg-black py-24 sm:py-32 lg:py-36"
    >
      {/* Subtle Top Divider Line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      {/* Ambient Top-Center Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[320px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Split Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_PREMIUM }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase">
              02 · Product introduction
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:leading-[1.1]">
              Everything Your Team Needs to{" "}
              <span className="text-gradient-light">Stay Connected.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE_PREMIUM }}
            className="space-y-4 text-base leading-relaxed text-zinc-400 lg:col-span-5"
          >
            <p>
              Managing a team shouldn&apos;t mean juggling endless conversations
              and disconnected activities.
            </p>
            <p className="text-zinc-300">
              CrackConnect brings your team&apos;s communication, tasks, and
              collaboration together in one shared workspace, making it easier
              to stay organized and work toward common goals.
            </p>
          </motion.div>
        </div>

        {/* Three Benefit Cards */}
        <div className="mt-14 grid gap-5 sm:mt-16 md:grid-cols-3 lg:gap-6">
          {BENEFITS.map((item, idx) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: 0.08 * idx,
                  ease: EASE_PREMIUM,
                }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[var(--surface)] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-[var(--surface-dark)] sm:p-8"
              >
                {/* Top Specular Edge Highlight on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                {/* Subtle Corner Radial Glow on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div>
                  {/* Card Top Row: Icon + Index */}
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-white transition-all duration-300 group-hover:border-white/25 group-hover:bg-white group-hover:text-black">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-semibold tracking-widest text-zinc-600 transition-colors duration-300 group-hover:text-zinc-400">
                      {item.number}
                    </span>
                  </div>

                  {/* Card Copy */}
                  <h3 className="mt-8 font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                    {item.description}
                  </p>
                </div>

                {/* Minimal Footer Accent */}
                <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
                  <span className="text-xs font-medium tracking-wide text-zinc-500 transition-colors duration-300 group-hover:text-zinc-300">
                    {item.accent}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-zinc-600 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}