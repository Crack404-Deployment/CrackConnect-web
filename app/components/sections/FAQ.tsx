"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Mail, ArrowUpRight } from "lucide-react";

const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

const FAQS = [
  {
    question: "What is CrackConnect?",
    answer:
      "CrackConnect is a team collaboration and workspace management application designed to help teams communicate, organize tasks, and work together.",
  },
  {
    question: "Where can I download CrackConnect?",
    answer: "You can download CrackConnect from the Google Play Store.",
  },
  {
    question: "Is CrackConnect available for Android?",
    answer: "Yes, CrackConnect is available as an Android application.",
  },
  {
    question: "Can I create a workspace for my team?",
    answer:
      "CrackConnect supports shared workspaces where teams can collaborate.",
  },
  {
    question: "Does CrackConnect offer subscriptions?",
    answer:
      "Subscription options and availability may depend on the current product release. Check the application for the latest information.",
  },
  {
    question: "How can I get support?",
    answer:
      "You can contact the CRACK404 support team at contact.support@crack404.com.",
    email: "contact.support@crack404.com",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-black py-24 sm:py-32 lg:py-36"
    >
      {/* Top Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      {/* Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.04)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Column: Sticky Header & Support Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: EASE_PREMIUM }}
            className="lg:sticky lg:top-28 lg:col-span-5"
          >
            <p className="text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase">
              08 · Frequently asked questions
            </p>
            <h2 className="mt-4 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:leading-[1.1]">
              Everything You{" "}
              <span className="text-gradient-light">Need to Know.</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Quick answers about CrackConnect, workspaces, and getting your
              team up and running.
            </p>

            {/* Direct Support Card */}
            <a
              href="mailto:contact.support@crack404.com"
              className="group mt-8 flex items-center justify-between rounded-2xl border border-white/12 bg-[var(--surface)] p-5 transition-all duration-300 hover:border-white/25 hover:bg-[var(--surface-dark)]"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white transition-all duration-300 group-hover:border-white/25 group-hover:bg-white group-hover:text-black">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">
                    Still have questions?
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400 transition-colors group-hover:text-zinc-200">
                    contact.support@crack404.com
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
            </a>
          </motion.div>

          {/* Right Column: Accordion List */}
          <div className="space-y-3.5 lg:col-span-7">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <motion.div
                  key={item.question}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.05 * idx,
                    ease: EASE_PREMIUM,
                  }}
                  className={`group relative overflow-hidden rounded-2xl border transition-colors duration-300 ${
                    isOpen
                      ? "border-white/25 bg-[var(--surface-dark)]"
                      : "border-white/12 bg-[var(--surface)] hover:border-white/20"
                  }`}
                >
                  {/* Specular Top Edge when Open */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent transition-opacity duration-300 ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => toggleItem(idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-7 sm:py-6"
                  >
                    <div className="flex items-center gap-4">
                      <span className="hidden font-mono text-xs font-semibold tracking-widest text-zinc-600 sm:inline">
                        0{idx + 1}
                      </span>
                      <span className="font-[family-name:var(--font-manrope)] text-base font-bold tracking-[-0.01em] text-white sm:text-lg">
                        {item.question}
                      </span>
                    </div>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 ${
                        isOpen
                          ? "border-white bg-white text-black"
                          : "border-white/12 bg-white/[0.04] text-zinc-400 group-hover:border-white/25 group-hover:text-white"
                      }`}
                    >
                      <Plus
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? "rotate-45" : "rotate-0"
                        }`}
                      />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 text-sm leading-relaxed text-zinc-400 sm:px-7 sm:pl-[4.25rem] sm:text-base">
                          {item.email ? (
                            <>
                              You can contact the CRACK404 support team at{" "}
                              <a
                                href={`mailto:${item.email}`}
                                className="font-medium text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                              >
                                {item.email}
                              </a>
                              .
                            </>
                          ) : (
                            item.answer
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}