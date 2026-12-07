"use client";

import { motion } from "framer-motion";
import { Download, UserPlus, LayoutGrid, MessageSquare } from "lucide-react";

const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

const STEPS = [
  {
    number: "01",
    title: "Download CrackConnect",
    description: "Get the application from Google Play.",
    icon: Download,
    meta: "Android App",
  },
  {
    number: "02",
    title: "Create Your Account",
    description: "Set up your account and get started.",
    icon: UserPlus,
    meta: "Quick Setup",
  },
  {
    number: "03",
    title: "Join or Create a Workspace",
    description: "Connect with your team in a shared workspace.",
    icon: LayoutGrid,
    meta: "Team Space",
  },
  {
    number: "04",
    title: "Start Collaborating",
    description: "Organize conversations and work together.",
    icon: MessageSquare,
    meta: "Live Sync",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-black py-24 sm:py-32 lg:py-36"
    >
      {/* Top Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      {/* Ambient Center Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[860px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase">
            06 · User journey
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:leading-[1.1]">
            Getting Started Is{" "}
            <span className="text-gradient-light">Simple.</span>
          </h2>
        </motion.div>

        {/* 4-Step Connected Journey */}
        <div className="relative mt-16 lg:mt-20">
          {/* Horizontal Connector Line (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-14 right-12 left-12 hidden h-px bg-gradient-to-r from-white/5 via-white/20 to-white/5 lg:block"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.08 * idx,
                    ease: EASE_PREMIUM,
                  }}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-[var(--surface-dark)] sm:p-7"
                >
                  {/* Specular Top Edge on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Corner Radial Glow on Hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />

                  <div>
                    {/* Step Icon & Number */}
                    <div className="flex items-center justify-between">
                      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-black text-white shadow-sm transition-all duration-300 group-hover:border-white/30 group-hover:bg-white group-hover:text-black">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold tracking-widest text-zinc-600 transition-colors duration-300 group-hover:text-zinc-400">
                        STEP {step.number}
                      </span>
                    </div>

                    {/* Step Content */}
                    <h3 className="mt-8 font-[family-name:var(--font-manrope)] text-lg font-bold tracking-[-0.02em] text-white sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                      {step.description}
                    </p>
                  </div>

                  {/* Subtle Footer Pill */}
                  <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-4">
                    <span className="text-[11px] font-medium tracking-wide text-zinc-500 transition-colors duration-300 group-hover:text-zinc-300">
                      {step.meta}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-700 transition-colors duration-300 group-hover:bg-white" />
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