"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutGrid,
  Hash,
  CheckSquare,
  Search,
  Bell,
  Plus,
  Lock,
  Paperclip,
  Send,
  CheckCircle2,
  Clock,
  Users,
  Sparkles,
} from "lucide-react";

const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

type TabId = "overview" | "communication" | "tasks";

const TABS: { id: TabId; label: string; caption: string; icon: typeof LayoutGrid }[] = [
  {
    id: "overview",
    label: "Workspace overview",
    caption: "A unified command center for team activity, channels, and progress.",
    icon: LayoutGrid,
  },
  {
    id: "communication",
    label: "Communication & channels",
    caption: "Focused threads and dedicated spaces that keep every discussion clear.",
    icon: Hash,
  },
  {
    id: "tasks",
    label: "Tasks & collaboration",
    caption: "Track deliverables, assign owners, and move work forward together.",
    icon: CheckSquare,
  },
];

export default function AppShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const currentTab = TABS.find((t) => t.id === activeTab)!;

  return (
    <section
      id="showcase"
      className="relative overflow-hidden bg-black py-24 sm:py-32 lg:py-40"
    >
      {/* Top Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      {/* Ambient Spotlight Behind Device */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[600px] w-[1000px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.07)_0%,transparent_65%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Minimal Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase">
            04 · Product experience
          </p>
          <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:leading-[1.1]">
            Experience{" "}
            <span className="text-gradient-light">CrackConnect.</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Explore a workspace built to make team communication and
            collaboration more organized.
          </p>
        </motion.div>

        {/* Segmented Showcase Switcher */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, delay: 0.1, ease: EASE_PREMIUM }}
          className="mt-10 flex justify-center sm:mt-12"
        >
          <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-white/12 bg-[var(--surface)] p-1.5">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors sm:px-5 sm:text-sm ${
                    isActive
                      ? "text-black"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="showcase-active-tab"
                      transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                      className="absolute inset-0 rounded-xl bg-white shadow-sm"
                    />
                  )}
                  <Icon className="relative z-10 h-4 w-4" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Large Desktop Device Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, delay: 0.15, ease: EASE_PREMIUM }}
          className="mt-10 sm:mt-12"
        >
          {/* Outer Metallic Bezel */}
          <div className="relative mx-auto max-w-6xl rounded-[28px] border border-white/15 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-2 shadow-[0_30px_100px_rgba(0,0,0,0.9)] sm:p-3">
            {/* Specular Top Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />

            {/* Inner App Window */}
            <div className="overflow-hidden rounded-[20px] border border-white/10 bg-[#09090B]">
              {/* Window Title Bar */}
              <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0D0D10] px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                </div>

                <div className="hidden items-center gap-2 rounded-lg border border-white/[0.08] bg-black/60 px-3 py-1 text-[11px] text-zinc-400 sm:flex">
                  <Search className="h-3 w-3 text-zinc-500" />
                  <span>app.crackconnect.io / {activeTab}</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <Bell className="h-4 w-4 text-zinc-500" />
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[10px] font-bold text-black">
                    RA
                  </span>
                </div>
              </div>

              {/* App Body: Sidebar + Dynamic Screen */}
              <div className="grid min-h-[480px] md:grid-cols-12 lg:min-h-[540px]">
                {/* Persistent App Sidebar */}
                <aside className="hidden border-r border-white/[0.08] bg-[#0B0B0E] p-4 md:col-span-3 md:flex md:flex-col md:justify-between">
                  <div>
                    <div className="flex items-center justify-between px-2 py-1.5">
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-white text-xs font-extrabold text-black">
                          C
                        </span>
                        <span className="text-sm font-bold text-white">
                          CrackConnect
                        </span>
                      </div>
                      <Plus className="h-4 w-4 text-zinc-500" />
                    </div>

                    <div className="mt-6 space-y-1">
                      {TABS.map((item) => {
                        const Icon = item.icon;
                        const active = activeTab === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors ${
                              active
                                ? "bg-white text-black font-semibold"
                                : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                            <span className="truncate">{item.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-7">
                      <p className="px-3 text-[10px] font-semibold tracking-wider text-zinc-600 uppercase">
                        Channels
                      </p>
                      <div className="mt-2 space-y-1">
                        {[
                          { name: "product-sync", locked: false, badge: "3" },
                          { name: "design-system", locked: false, badge: "" },
                          { name: "engineering", locked: false, badge: "" },
                          { name: "leadership", locked: true, badge: "1" },
                        ].map((ch) => (
                          <div
                            key={ch.name}
                            className="flex items-center justify-between rounded-lg px-3 py-1.5 text-xs text-zinc-400"
                          >
                            <span className="flex items-center gap-2">
                              {ch.locked ? (
                                <Lock className="h-3 w-3 text-zinc-600" />
                              ) : (
                                <Hash className="h-3 w-3 text-zinc-600" />
                              )}
                              {ch.name}
                            </span>
                            {ch.badge && (
                              <span className="rounded-full bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold text-zinc-300">
                                {ch.badge}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Team Online Footer */}
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-medium text-zinc-300">
                        Active Team
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-zinc-400">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />8 online
                      </span>
                    </div>
                  </div>
                </aside>

                {/* Dynamic Main Canvas */}
                <div className="relative p-5 sm:p-7 md:col-span-9">
                  <AnimatePresence mode="wait">
                    {activeTab === "overview" && <OverviewScreen key="overview" />}
                    {activeTab === "communication" && (
                      <CommunicationScreen key="communication" />
                    )}
                    {activeTab === "tasks" && <TasksScreen key="tasks" />}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Minimal Caption Below Device */}
          <p className="mt-6 text-center text-sm text-zinc-500">
            {currentTab.caption}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------- 1. WORKSPACE OVERVIEW SCREEN ---------------- */
function OverviewScreen() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: EASE_PREMIUM }}
      className="flex h-full flex-col justify-between space-y-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs text-zinc-500">Workspace Overview</p>
          <h3 className="mt-1 font-[family-name:var(--font-manrope)] text-xl font-bold text-white">
            Good morning, Team
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {["AR", "MK", "SN", "JD"].map((m, i) => (
              <span
                key={m}
                className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#09090B] text-[10px] font-bold ${
                  i === 0 ? "bg-white text-black" : "bg-zinc-800 text-zinc-200"
                }`}
              >
                {m}
              </span>
            ))}
          </div>
          <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-zinc-300">
            Sprint 14
          </span>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {[
          { label: "Active Tasks", value: "24", meta: "6 due today" },
          { label: "Unread Threads", value: "04", meta: "2 channels" },
          { label: "Completion", value: "92%", meta: "+8% this week" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4"
          >
            <p className="text-[11px] text-zinc-500">{stat.label}</p>
            <p className="mt-2 font-[family-name:var(--font-manrope)] text-2xl font-extrabold text-white">
              {stat.value}
            </p>
            <p className="mt-1 text-[11px] text-zinc-400">{stat.meta}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity & Milestones */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-white">Recent Activity</p>
            <Sparkles className="h-3.5 w-3.5 text-zinc-500" />
          </div>
          <div className="mt-3.5 space-y-3">
            {[
              { user: "AR", text: "Updated design specs in #design-system", time: "2m" },
              { user: "MK", text: "Completed Mobile Navigation task", time: "18m" },
              { user: "SN", text: "Shared Q4 launch timeline", time: "1h" },
            ].map((act) => (
              <div key={act.text} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-800 text-[9px] font-bold text-white">
                    {act.user}
                  </span>
                  <span className="text-zinc-300">{act.text}</span>
                </div>
                <span className="text-[10px] text-zinc-500">{act.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-white">Sprint Progress</p>
            <span className="text-[11px] text-zinc-400">18 / 20 tasks</span>
          </div>
          <div className="mt-4 space-y-3.5">
            {[
              { name: "Product Launch", pct: "90%" },
              { name: "Design System", pct: "100%" },
              { name: "API Integration", pct: "72%" },
            ].map((proj) => (
              <div key={proj.name}>
                <div className="flex justify-between text-[11px]">
                  <span className="text-zinc-300">{proj.name}</span>
                  <span className="text-zinc-500">{proj.pct}</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className="h-full rounded-full bg-white"
                    style={{ width: proj.pct }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------------- 2. COMMUNICATION & CHANNELS SCREEN ---------------- */
function CommunicationScreen() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: EASE_PREMIUM }}
      className="flex h-full flex-col justify-between"
    >
      {/* Channel Header */}
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/[0.06] text-white">
            <Hash className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-white">product-sync</h3>
            <p className="text-[11px] text-zinc-500">
              12 members · Daily alignment & release updates
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-[11px] text-zinc-300">
          <Users className="h-3 w-3" />
          12
        </span>
      </div>

      {/* Chat Messages */}
      <div className="my-6 space-y-5">
        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-bold text-black">
            AR
          </span>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-white">Alex Rivera</span>
              <span className="text-[10px] text-zinc-500">10:14 AM</span>
            </div>
            <div className="max-w-lg rounded-2xl rounded-tl-sm border border-white/[0.08] bg-white/[0.04] px-4 py-2.5 text-xs leading-relaxed text-zinc-200">
              Just uploaded the final workspace mockups. All task states and
              channel filters are ready for engineering review.
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-black/60 px-3 py-1.5 text-[11px] text-zinc-300">
              <Paperclip className="h-3 w-3 text-zinc-500" />
              <span>workspace-v2-specs.fig</span>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-bold text-white ring-1 ring-white/15">
            MK
          </span>
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-white">Maya Kim</span>
              <span className="text-[10px] text-zinc-500">10:16 AM</span>
            </div>
            <div className="max-w-lg rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 text-xs font-medium leading-relaxed text-black">
              Looks super clean. I&apos;ve linked the components to Sprint 14
              tasks so everyone can track progress directly.
            </div>
          </div>
        </div>
      </div>

      {/* Composer Bar */}
      <div className="flex items-center justify-between rounded-2xl border border-white/12 bg-black/70 px-4 py-3">
        <span className="text-xs text-zinc-500">Message #product-sync...</span>
        <div className="flex items-center gap-2">
          <Paperclip className="h-4 w-4 text-zinc-500" />
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-black">
            <Send className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}

/* ---------------- 3. TASKS & COLLABORATION SCREEN ---------------- */
type BoardTask = {
  name: string;
  owner: string;
  due: string;
  done?: boolean;
};

type BoardColumn = {
  title: string;
  count: number;
  tasks: BoardTask[];
};

function TasksScreen() {
  const columns: BoardColumn[] = [
    {
      title: "In Progress",
      count: 2,
      tasks: [
        { name: "Finalize mobile responsive grid", owner: "MK", due: "Today" },
        { name: "Channel permissions audit", owner: "JD", due: "Tomorrow" },
      ],
    },
    {
      title: "In Review",
      count: 2,
      tasks: [
        { name: "Workspace onboarding flow", owner: "AR", due: "Today" },
        { name: "Notification digest rules", owner: "SN", due: "Fri" },
      ],
    },
    {
      title: "Completed",
      count: 2,
      tasks: [
        { name: "Design system typography", owner: "AR", due: "Done", done: true },
        { name: "Real-time sync engine", owner: "MK", due: "Done", done: true },
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, ease: EASE_PREMIUM }}
      className="flex h-full flex-col justify-between space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-zinc-500">Tasks & Collaboration</p>
          <h3 className="mt-1 font-[family-name:var(--font-manrope)] text-xl font-bold text-white">
            Sprint 14 Board
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-black">
          <Plus className="h-3.5 w-3.5" />
          New Task
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {columns.map((col) => (
          <div
            key={col.title}
            className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-3.5"
          >
            <div className="flex items-center justify-between pb-3">
              <span className="text-xs font-semibold text-white">
                {col.title}
              </span>
              <span className="rounded-md bg-white/[0.08] px-1.5 py-0.5 text-[10px] font-semibold text-zinc-400">
                {col.count}
              </span>
            </div>

            <div className="space-y-2.5">
              {col.tasks.map((task) => (
                <div
                  key={task.name}
                  className="rounded-xl border border-white/[0.08] bg-[#0D0D10] p-3"
                >
                  <p
                    className={`text-xs font-medium leading-snug ${
                      task.done ? "text-zinc-500 line-through" : "text-zinc-200"
                    }`}
                  >
                    {task.name}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 text-[10px] text-zinc-500">
                      {task.done ? (
                        <CheckCircle2 className="h-3 w-3 text-white" />
                      ) : (
                        <Clock className="h-3 w-3" />
                      )}
                      {task.due}
                    </span>
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-800 text-[9px] font-bold text-white">
                      {task.owner}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}