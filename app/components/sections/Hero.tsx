"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  CheckSquare,
  Users,
  Bell,
  Search,
  Hash,
  Plus,
  Send,
  Layers,
  ShieldCheck,
  Zap,
} from "lucide-react";

// Replace with your official CrackConnect Google Play Store URL
const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.crackconnect.app";

const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

const CHANNELS = [
  { id: "product", name: "product-sync", unread: 2 },
  { id: "design", name: "design-system", unread: 0 },
  { id: "launch", name: "q4-launch", unread: 5 },
];

export default function Hero() {
  const [activeChannel, setActiveChannel] = useState("product");
  const [tasks, setTasks] = useState([
    { id: 1, label: "Finalize API sync", tag: "Core", done: true },
    { id: 2, label: "Team standup notes", tag: "Ops", done: true },
    { id: 3, label: "Publish release build", tag: "v2.4", done: false },
    { id: 4, label: "QA mobile onboarding", tag: "App", done: false },
  ]);

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-black pt-32 pb-20 sm:pt-40 sm:pb-28 lg:pt-44 lg:pb-32"
    >
      {/* 1. Ambient Studio Backdrop & Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Top Radial Spotlight */}
        <div className="absolute -top-36 left-1/2 h-[480px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.03)_45%,transparent_75%)] blur-2xl" />

        {/* Subtle Architectural Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_55%,transparent_100%)]" />

        {/* Glowing Monochrome Horizon Arc Behind Showcase */}
        <div className="absolute top-[52%] left-1/2 h-[600px] w-[1400px] -translate-x-1/2 rounded-[100%] border-t border-white/25 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.02)_30%,transparent_65%)] shadow-[0_-25px_90px_-20px_rgba(255,255,255,0.18)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 2. CENTERED HERO COPY */}
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* Clean Eyebrow Text (No Box / No Dot Animation) */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_PREMIUM }}
            className="text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase"
          >
            TEAMWORK, CONNECTED.
          </motion.p>

          {/* Main Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE_PREMIUM }}
            className="mt-5 font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]"
          >
            Great Teams Don&apos;t Just Work Together.{" "}
            <span className="bg-gradient-to-b from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
              They Connect.
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE_PREMIUM }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            Bring your team&apos;s conversations, tasks, and collaboration into
            one organized workspace. CrackConnect helps teams stay connected,
            work smarter, and keep everything moving forward.
          </motion.p>

          {/* Centered CTA Pair */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24, ease: EASE_PREMIUM }}
            className="mt-9 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row"
          >
            {/* Primary Solid White CTA */}
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen group inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black shadow-[0_0_40px_-8px_rgba(255,255,255,0.45)] transition-all duration-300 hover:scale-[1.02] hover:bg-zinc-100 hover:shadow-[0_0_55px_-6px_rgba(255,255,255,0.65)] active:scale-[0.98] sm:w-auto"
            >
              <svg
                className="h-4 w-4 shrink-0 fill-current text-black"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
              </svg>
              <span>Download on Google Play</span>
            </a>

            {/* Secondary Glass CTA */}
            <Link
              href="/#features"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/35 hover:bg-white/[0.09] active:scale-[0.98] sm:w-auto"
            >
              <span>Explore Features</span>
              <ArrowRight className="h-4 w-4 text-zinc-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white" />
            </Link>
          </motion.div>

          {/* Compact Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.34, ease: EASE_PREMIUM }}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-zinc-500"
          >
            <span className="flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-zinc-300" />
              Real-time team sync
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:block" />
            <span className="flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-zinc-300" />
              Chat &amp; tasks unified
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:block" />
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-zinc-300" />
              Private workspaces
            </span>
          </motion.div>
        </div>

        {/* 3. CENTERED WIDE WORKSPACE SHOWCASE */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.25, ease: EASE_PREMIUM }}
          className="relative mx-auto mt-16 max-w-5xl sm:mt-20"
        >
          {/* Outer Specular Glass Frame */}
          <div className="relative rounded-3xl border border-white/15 bg-zinc-950/90 p-2 shadow-[0_30px_100px_-20px_rgba(0,0,0,1),0_0_60px_-25px_rgba(255,255,255,0.16)] backdrop-blur-2xl sm:p-3">
            {/* Top Specular Edge Highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
            />

            {/* Inner Workspace Window */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#070709]">
              {/* Top Window Bar */}
              <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  </div>
                  <div className="hidden h-4 w-px bg-white/10 sm:block" />
                  <span className="font-[family-name:var(--font-manrope)] text-xs font-bold tracking-wide text-white">
                    CrackConnect Workspace
                  </span>
                </div>

                {/* Search Bar Pill */}
                <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-black/60 px-3.5 py-1 text-xs text-zinc-500 md:flex">
                  <Search className="h-3.5 w-3.5" />
                  <span>Search messages, tasks, or teammates...</span>
                </div>

                {/* Right Status */}
                <div className="flex items-center gap-2.5">
                  <div className="flex -space-x-1.5">
                    {["AR", "MK", "SN"].map((initials, idx) => (
                      <span
                        key={initials}
                        className={`flex h-6 w-6 items-center justify-center rounded-full border border-black text-[9px] font-bold ${
                          idx === 0
                            ? "bg-white text-black"
                            : "bg-zinc-800 text-zinc-200"
                        }`}
                      >
                        {initials}
                      </span>
                    ))}
                  </div>
                  <div className="relative flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-300">
                    <Bell className="h-3.5 w-3.5" />
                    <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-white" />
                  </div>
                </div>
              </div>

              {/* 3-Column Workspace Grid */}
              <div className="grid divide-y divide-white/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
                {/* Left Sidebar: Channels & Navigation */}
                <div className="hidden flex-col justify-between bg-white/[0.015] p-4 lg:col-span-3 lg:flex">
                  <div>
                    <p className="px-2 text-[10px] font-bold tracking-[0.16em] text-zinc-500 uppercase">
                      Channels
                    </p>
                    <div className="mt-2.5 space-y-1">
                      {CHANNELS.map((ch) => (
                        <button
                          key={ch.id}
                          type="button"
                          onClick={() => setActiveChannel(ch.id)}
                          className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-xs font-medium transition ${
                            activeChannel === ch.id
                              ? "bg-white text-black font-semibold"
                              : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                          }`}
                        >
                          <span className="flex items-center gap-1.5">
                            <Hash className="h-3.5 w-3.5 opacity-70" />
                            {ch.name}
                          </span>
                          {ch.unread > 0 && (
                            <span
                              className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                                activeChannel === ch.id
                                  ? "bg-black/15 text-black"
                                  : "bg-white/10 text-zinc-300"
                              }`}
                            >
                              {ch.unread}
                            </span>
                          )}
                        </button>
                      ))}
                    </div>

                    <p className="mt-6 px-2 text-[10px] font-bold tracking-[0.16em] text-zinc-500 uppercase">
                      Views
                    </p>
                    <div className="mt-2.5 space-y-1 text-xs text-zinc-400">
                      <div className="flex items-center gap-2 rounded-xl px-2.5 py-2 hover:bg-white/[0.04]">
                        <MessageSquare className="h-3.5 w-3.5" />
                        <span>Direct Messages</span>
                      </div>
                      <div className="flex items-center gap-2 rounded-xl px-2.5 py-2 hover:bg-white/[0.04]">
                        <CheckSquare className="h-3.5 w-3.5" />
                        <span>Sprint Board</span>
                      </div>
                      <div className="flex items-center gap-2 rounded-xl px-2.5 py-2 hover:bg-white/[0.04]">
                        <Users className="h-3.5 w-3.5" />
                        <span>Team Directory</span>
                      </div>
                    </div>
                  </div>

                  {/* Active Status Footer */}
                  <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-white">
                      <span className="h-2 w-2 rounded-full bg-white" />
                      <span>All systems synced</span>
                    </div>
                    <p className="mt-1 text-[11px] text-zinc-500">
                      12 teammates active now
                    </p>
                  </div>
                </div>

                {/* Center Column: Live Team Chat */}
                <div className="flex flex-col justify-between p-4 sm:p-5 lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2">
                        <Hash className="h-4 w-4 text-zinc-400" />
                        <span className="text-sm font-bold text-white">
                          {CHANNELS.find((c) => c.id === activeChannel)?.name}
                        </span>
                      </div>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[10px] font-medium text-zinc-400">
                        Live Sync
                      </span>
                    </div>

                    {/* Messages */}
                    <div className="mt-4 space-y-3.5">
                      <div className="flex items-start gap-2.5">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-bold text-black">
                          AR
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-white">
                              Amina R.
                            </span>
                            <span className="text-[10px] text-zinc-500">
                              9:40 AM
                            </span>
                          </div>
                          <div className="mt-1 rounded-2xl rounded-tl-sm bg-white/[0.07] px-3.5 py-2 text-xs leading-relaxed text-zinc-200">
                            Updated the mobile onboarding flow and synced the
                            sprint tasks. Ready for review!
                          </div>
                        </div>
                      </div>

                      <div className="flex items-start gap-2.5">
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-bold text-white ring-1 ring-white/15">
                          MK
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-white">
                              Malik K.
                            </span>
                            <span className="text-[10px] text-zinc-500">
                              9:41 AM
                            </span>
                          </div>
                          <div className="mt-1 rounded-2xl rounded-tl-sm bg-white px-3.5 py-2 text-xs leading-relaxed font-medium text-black">
                            Looks super clean. Pushing the release build to
                            staging right now.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Message Input Mock */}
                  <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                    <span className="text-xs text-zinc-500">
                      Message #
                      {CHANNELS.find((c) => c.id === activeChannel)?.name}...
                    </span>
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Plus className="h-3.5 w-3.5" />
                      <Send className="h-3.5 w-3.5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Right Column: Sprint Progress & Interactive Tasks */}
                <div className="flex flex-col gap-4 bg-white/[0.015] p-4 sm:p-5 lg:col-span-4">
                  {/* Sprint Progress Card */}
                  <div className="rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-white/[0.02] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">
                        Q4 Launch Sprint
                      </span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-black">
                        82%
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] text-zinc-400">
                      9 of 11 team milestones completed
                    </p>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "82%" }}
                        transition={{
                          duration: 0.9,
                          delay: 0.45,
                          ease: EASE_PREMIUM,
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-zinc-400 to-white"
                      />
                    </div>
                  </div>

                  {/* Interactive Tasks */}
                  <div className="flex-1 rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold tracking-[0.14em] text-zinc-400 uppercase">
                        Today&apos;s Tasks
                      </span>
                      <span className="text-[10px] text-zinc-500">
                        Click to toggle
                      </span>
                    </div>

                    <div className="mt-3 space-y-2.5">
                      {tasks.map((task) => (
                        <button
                          key={task.id}
                          type="button"
                          onClick={() => toggleTask(task.id)}
                          className="flex w-full items-center justify-between rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-left text-xs transition hover:border-white/20"
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-md border transition-colors ${
                                task.done
                                  ? "border-white bg-white text-black"
                                  : "border-zinc-600"
                              }`}
                            >
                              {task.done && (
                                <CheckCircle2 className="h-3 w-3" />
                              )}
                            </span>
                            <span
                              className={
                                task.done
                                  ? "text-zinc-500 line-through"
                                  : "text-zinc-100"
                              }
                            >
                              {task.label}
                            </span>
                          </div>
                          <span className="rounded bg-white/10 px-1.5 py-0.5 text-[9px] font-medium text-zinc-300">
                            {task.tag}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Fade-Out Mask for Seamless Transition */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -bottom-1 h-24 bg-gradient-to-t from-black via-black/70 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}