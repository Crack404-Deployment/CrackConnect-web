"use client";

import { motion } from "framer-motion";
import { Layers, Users, Smartphone, CheckCircle2 } from "lucide-react";

const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

const BENEFITS = [
  {
    number: "01",
    title: "Organized team activities.",
    detail:
      "Keep conversations, milestones, and daily updates structured in one streamlined timeline.",
    icon: Layers,
    tag: "Structured workflow",
  },
  {
    number: "02",
    title: "A shared collaboration environment.",
    detail:
      "Give every member clear visibility into ongoing work without switching between scattered tools.",
    icon: Users,
    tag: "Unified workspace",
  },
  {
    number: "03",
    title: "Convenient access through Android.",
    detail:
      "Stay synced with your team, reply to threads, and track progress wherever you are.",
    icon: Smartphone,
    tag: "Android ready",
  },
];

export default function WhyCrackConnect() {
  return (
    <section
      id="why-crackconnect"
      className="relative overflow-hidden bg-black py-24 sm:py-32 lg:py-36"
    >
      {/* Top Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      {/* Ambient Side Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-0 h-[460px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Column: Editorial Header & Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_PREMIUM }}
            className="lg:sticky lg:top-28 lg:col-span-5"
          >
            <p className="text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase">
              05 · Differentiation
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:leading-[1.1]">
              Less Complexity.{" "}
              <span className="text-gradient-light">More Connected Teams.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
              CrackConnect brings essential team collaboration tools together in
              one place, helping teams spend less time managing scattered
              activities and more time getting things done.
            </p>

            {/* Minimal Status Strip */}
            <div className="mt-8 inline-flex items-center gap-3 rounded-2xl border border-white/12 bg-[var(--surface)] px-4 py-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white text-black">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-white">
                  Built for focus & clarity
                </p>
                <p className="text-[11px] text-zinc-500">
                  One workspace · Zero clutter
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Three Stacked Benefit Cards */}
          <div className="space-y-4 lg:col-span-7">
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
                  className="group relative overflow-hidden rounded-3xl border border-white/12 bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/25 hover:bg-[var(--surface-dark)] sm:p-8"
                >
                  {/* Specular Top Edge on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-white transition-all duration-300 group-hover:border-white/25 group-hover:bg-white group-hover:text-black">
                        <Icon className="h-5 w-5" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-semibold tracking-widest text-zinc-600 transition-colors group-hover:text-zinc-400">
                            {item.number}
                          </span>
                          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium tracking-wide text-zinc-400">
                            {item.tag}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-2 max-w-lg text-sm leading-relaxed text-zinc-400">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}