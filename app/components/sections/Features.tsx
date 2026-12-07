"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  CheckSquare,
  Hash,
  Users,
  CheckCircle2,
  Lock,
  Sparkles,
} from "lucide-react";

const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

export default function Features() {
  return (
    <section
      id="features"
      className="relative overflow-hidden bg-black py-24 sm:py-32 lg:py-36"
    >
      {/* Top Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      {/* Ambient Backdrop Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase">
            03 · Main features
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:leading-[1.1]">
            Collaboration{" "}
            <span className="text-gradient-light">Made Simple.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Everything comes together in one workspace designed to help your
            team stay connected and organized.
          </p>
        </motion.div>

        {/* 2x2 Premium Bento Grid */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:mt-20">
          {/* 01. Team Communication */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE_PREMIUM }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[var(--surface)] p-7 transition-all duration-300 hover:border-white/25 hover:bg-[var(--surface-dark)] sm:p-9"
          >
            {/* Hover Specular Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            {/* Header Row */}
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-white transition-all duration-300 group-hover:border-white/25 group-hover:bg-white group-hover:text-black">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-semibold tracking-widest text-zinc-600 transition-colors group-hover:text-zinc-400">
                  01
                </span>
              </div>

              <h3 className="mt-6 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-[-0.02em] text-white">
                Team Communication
              </h3>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                Keep your conversations connected and make it easier for
                everyone to stay informed.
              </p>
            </div>

            {/* Mini UI Preview: Live Chat Thread */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-black/70 p-4 shadow-inner">
              <div className="space-y-3">
                <div className="flex items-start gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[9px] font-bold text-black">
                    AR
                  </span>
                  <div className="rounded-2xl rounded-tl-sm bg-white/[0.07] px-3 py-2 text-xs text-zinc-200">
                    Design specs are finalized and linked to the sprint.
                  </div>
                </div>
                <div className="flex items-start justify-end gap-2.5">
                  <div className="rounded-2xl rounded-tr-sm bg-white px-3 py-2 text-xs font-medium text-black">
                    Awesome—kicking off the mobile build now.
                  </div>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[9px] font-bold text-white ring-1 ring-white/15">
                    MK
                  </span>
                </div>
              </div>
              <div className="mt-3.5 flex items-center justify-between border-t border-white/[0.07] pt-2.5 text-[11px] text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  Synced in real time
                </span>
                <span>2 replies</span>
              </div>
            </div>
          </motion.div>

          {/* 02. Task Management */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_PREMIUM }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[var(--surface)] p-7 transition-all duration-300 hover:border-white/25 hover:bg-[var(--surface-dark)] sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-white transition-all duration-300 group-hover:border-white/25 group-hover:bg-white group-hover:text-black">
                  <CheckSquare className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-semibold tracking-widest text-zinc-600 transition-colors group-hover:text-zinc-400">
                  02
                </span>
              </div>

              <h3 className="mt-6 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-[-0.02em] text-white">
                Task Management
              </h3>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                Organize team activities, manage tasks, and keep track of
                ongoing work.
              </p>
            </div>

            {/* Mini UI Preview: Task Checklist */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-black/70 p-4 shadow-inner">
              <div className="space-y-2.5">
                {[
                  { label: "Review onboarding flow", tag: "Done", done: true },
                  { label: "Sync Q4 sprint deliverables", tag: "In Progress", done: false },
                  { label: "Prepare release notes", tag: "Up Next", done: false },
                ].map((task) => (
                  <div
                    key={task.label}
                    className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.03] px-3 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-md border ${
                          task.done
                            ? "border-white bg-white text-black"
                            : "border-zinc-600"
                        }`}
                      >
                        {task.done && <CheckCircle2 className="h-3 w-3" />}
                      </span>
                      <span
                        className={
                          task.done
                            ? "text-zinc-500 line-through"
                            : "text-zinc-200"
                        }
                      >
                        {task.label}
                      </span>
                    </div>
                    <span className="rounded-md bg-white/[0.08] px-2 py-0.5 text-[10px] font-medium text-zinc-300">
                      {task.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 03. Dedicated Channels */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_PREMIUM }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[var(--surface)] p-7 transition-all duration-300 hover:border-white/25 hover:bg-[var(--surface-dark)] sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-white transition-all duration-300 group-hover:border-white/25 group-hover:bg-white group-hover:text-black">
                  <Hash className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-semibold tracking-widest text-zinc-600 transition-colors group-hover:text-zinc-400">
                  03
                </span>
              </div>

              <h3 className="mt-6 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-[-0.02em] text-white">
                Dedicated Channels
              </h3>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                Keep different discussions organized in dedicated spaces.
              </p>
            </div>

            {/* Mini UI Preview: Channel Directory */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-black/70 p-4 shadow-inner">
              <div className="space-y-1.5">
                {[
                  { name: "product-sync", unread: 3, active: true, locked: false },
                  { name: "design-system", unread: 0, active: false, locked: false },
                  { name: "leadership-ops", unread: 1, active: false, locked: true },
                ].map((ch) => (
                  <div
                    key={ch.name}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium ${
                      ch.active
                        ? "bg-white text-black font-semibold"
                        : "text-zinc-400 hover:bg-white/[0.04]"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      {ch.locked ? (
                        <Lock className="h-3.5 w-3.5 opacity-75" />
                      ) : (
                        <Hash className="h-3.5 w-3.5 opacity-75" />
                      )}
                      {ch.name}
                    </span>
                    {ch.unread > 0 && (
                      <span
                        className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                          ch.active
                            ? "bg-black/15 text-black"
                            : "bg-white/10 text-zinc-300"
                        }`}
                      >
                        {ch.unread}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* 04. Team Collaboration */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE_PREMIUM }}
            className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/12 bg-[var(--surface)] p-7 transition-all duration-300 hover:border-white/25 hover:bg-[var(--surface-dark)] sm:p-9"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-white/[0.04] text-white transition-all duration-300 group-hover:border-white/25 group-hover:bg-white group-hover:text-black">
                  <Users className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-semibold tracking-widest text-zinc-600 transition-colors group-hover:text-zinc-400">
                  04
                </span>
              </div>

              <h3 className="mt-6 font-[family-name:var(--font-manrope)] text-2xl font-bold tracking-[-0.02em] text-white">
                Team Collaboration
              </h3>
              <p className="mt-2.5 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
                Create a shared environment where members can coordinate their
                work.
              </p>
            </div>

            {/* Mini UI Preview: Shared Workspace Presence */}
            <div className="mt-8 rounded-2xl border border-white/10 bg-black/70 p-4 shadow-inner">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {["AR", "MK", "SN", "JD"].map((initials, idx) => (
                      <span
                        key={initials}
                        className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-black text-[10px] font-bold ${
                          idx === 0
                            ? "bg-white text-black"
                            : "bg-zinc-800 text-zinc-200"
                        }`}
                      >
                        {initials}
                      </span>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Shared Workspace
                    </p>
                    <p className="text-[11px] text-zinc-500">
                      4 members collaborating
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[10px] font-semibold text-zinc-200">
                  <Sparkles className="h-3 w-3" />
                  Active
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/[0.07] pt-3.5 text-center">
                <div className="rounded-xl bg-white/[0.03] py-2">
                  <p className="text-xs font-bold text-white">12</p>
                  <p className="text-[10px] text-zinc-500">Channels</p>
                </div>
                <div className="rounded-xl bg-white/[0.03] py-2">
                  <p className="text-xs font-bold text-white">98%</p>
                  <p className="text-[10px] text-zinc-500">On track</p>
                </div>
                <div className="rounded-xl bg-white/[0.03] py-2">
                  <p className="text-xs font-bold text-white">Live</p>
                  <p className="text-[10px] text-zinc-500">Sync</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}