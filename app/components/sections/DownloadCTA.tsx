"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

export default function DownloadCTA() {
  return (
    <section
      id="download"
      className="relative overflow-hidden bg-black py-24 sm:py-32 lg:py-36"
    >
      {/* Top Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EASE_PREMIUM }}
          className="animated-dark-gradient relative overflow-hidden rounded-[32px] border border-white/15 px-6 py-16 text-center shadow-[0_30px_100px_rgba(0,0,0,0.85)] sm:px-12 sm:py-24 lg:px-20 lg:py-28"
        >
          {/* Top Specular Edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-16 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
          />

          {/* Ambient Radial Spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.12)_0%,transparent_65%)] blur-3xl"
          />

          {/* Subtle Architectural Grid Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
          />

          <div className="relative z-10 mx-auto max-w-3xl">
            <p className="text-xs font-bold tracking-[0.2em] text-zinc-400 uppercase">
              07 · Conversion section
            </p>

            <h2 className="mt-5 font-[family-name:var(--font-manrope)] text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              Your Team Is Just{" "}
              <span className="text-gradient-light">One Connection Away.</span>
            </h2>

            <div className="mx-auto mt-6 max-w-xl space-y-2 text-base leading-relaxed text-zinc-400 sm:text-lg">
              <p className="font-medium text-zinc-200">
                Bring your team together with CrackConnect.
              </p>
              <p>
                Download the application and experience a more organized way to
                collaborate.
              </p>
            </div>

            {/* Primary Google Play CTA */}
            <div className="mt-10 flex flex-col items-center justify-center">
              <a
                href="#"
                className="animated-button-gradient btn-sheen group inline-flex items-center gap-3 rounded-2xl px-7 py-4 text-sm font-bold text-black shadow-[0_0_40px_rgba(255,255,255,0.18)] transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98] sm:px-8 sm:py-4.5 sm:text-base"
              >
                {/* Google Play Icon */}
                <svg
                  className="h-5 w-5 shrink-0 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                </svg>
                <span>Download on Google Play</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <p className="mt-5 text-xs font-medium tracking-wide text-zinc-500 sm:text-sm">
                Start connecting your team today.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}