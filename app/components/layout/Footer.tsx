"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight, ArrowUp } from "lucide-react";

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.crackconnect.app";

const EASE_PREMIUM = [0.16, 1, 0.3, 1] as const;

const PRODUCT_LINKS = [
  { name: "Features", href: "/#features" },
  { name: "Download", href: "/#download" },
  { name: "About", href: "/#about" },
];

const SUPPORT_LINKS = [
  { name: "Contact", href: "mailto:contact.support@crack404.com" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Terms & Conditions", href: "/terms" },
];

export default function Footer() {
  const pathname = usePathname();
  const isLegalPage =
    pathname === "/privacy-policy" || pathname === "/terms";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className={
        isLegalPage
          ? "hidden relative overflow-hidden bg-black pt-20 pb-10 sm:pt-28 md:block"
          : "relative overflow-hidden bg-black pt-20 pb-10 sm:pt-28"
      }
    >
      {/* Top Specular Hairline Divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
      />

      {/* Subtle Ambient Bottom Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 h-[320px] w-[780px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main Footer Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: EASE_PREMIUM }}
          className="grid gap-12 pb-16 md:grid-cols-12 lg:gap-16"
        >
          {/* Brand Column */}
          <div className="md:col-span-5 lg:col-span-6">
            <Link
              href="/#home"
              className="group inline-flex items-center gap-3 focus:outline-none"
            >
              <div className="isolate flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-white/[0.06] transition-all duration-300 group-hover:scale-105 group-hover:border-white/30 group-hover:bg-white/[0.12]">
               <Image
    src="/logo.png"
    alt="CrackConnect logo"
    width={40}
    height={40}
    className="h-full w-full object-contain mix-blend-screen"
  />
              </div>
              <span className="font-[family-name:var(--font-manrope)] text-xl font-extrabold tracking-tight text-white">
                Crack<span className="text-zinc-400">Connect</span>
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-base font-medium text-zinc-400">
              One workspace. Better teamwork.
            </p>

            {/* Compact Google Play Action Pill */}
            <div className="mt-7">
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sheen group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:border-white/35 hover:bg-white hover:text-black"
              >
                <svg
                  className="h-3.5 w-3.5 shrink-0 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
                </svg>
                <span>Get it on Google Play</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:gap-12 md:col-span-7 lg:col-span-6">
            {/* Product Column */}
            <div>
              <h3 className="text-xs font-bold tracking-[0.18em] text-zinc-500 uppercase">
                Product
              </h3>
              <ul className="mt-5 space-y-3.5">
                {PRODUCT_LINKS.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-white"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Column */}
            <div>
              <h3 className="text-xs font-bold tracking-[0.18em] text-zinc-500 uppercase">
                Support
              </h3>
              <ul className="mt-5 space-y-3.5">
                {SUPPORT_LINKS.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm font-medium text-zinc-400 transition-colors duration-200 hover:text-white"
                    >
                      <span>{link.name}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Bottom Legal & Credits Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-zinc-500 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-start">
            <span className="inline-flex items-center gap-2 font-medium text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
              Developed by Crack404
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span>© 2026 CRACK404. All rights reserved.</span>
          </div>

          {/* Back to Top Button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-zinc-400 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Subtle Architectural Brand Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-12 select-none overflow-hidden text-center"
        >
          <p className="font-[family-name:var(--font-manrope)] text-[clamp(3.2rem,12vw,9.5rem)] leading-none font-extrabold tracking-[-0.04em] bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-transparent bg-clip-text text-transparent">
            CRACKCONNECT
          </p>
        </div>
      </div>
    </footer>
  );
}