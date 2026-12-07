"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import {
  Home,
  Sparkles,
  Info,
  Mail,
  ArrowUpRight,
  ChevronRight,
  Smartphone,
} from "lucide-react";
import { cn } from "./../../lib/utils";

const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=com.crackconnect.app";

const NAV_LINKS = [
  {
    name: "Home",
    href: "/#home",
    description: "Product overview",
    icon: Home,
  },
  {
    name: "Features",
    href: "/#features",
    description: "Explore capabilities",
    icon: Sparkles,
  },
  {
    name: "About",
    href: "/#about",
    description: "Our story & mission",
    icon: Info,
  },
  {
    name: "Contact",
    href: "/#contact",
    description: "Support & inquiries",
    icon: Mail,
  },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [activeLink, setActiveLink] = useState("Home");
  const pathname = usePathname();
  const isLegalPage =
    pathname === "/privacy-policy" || pathname === "/terms";

  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 24);
  });

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className={isLegalPage ? "hidden md:block" : ""}>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <nav
          aria-label="Primary Navigation"
          className={cn(
            "relative mx-auto flex items-center justify-between overflow-hidden rounded-full border transition-all duration-500 ease-out",
            isScrolled
              ? "max-w-4xl border-white/15 bg-black/80 px-3 py-2 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.06)] backdrop-blur-2xl"
              : "max-w-6xl border-white/10 bg-zinc-950/70 px-4 py-2.5 shadow-[0_12px_40px_-10px_rgba(0,0,0,0.75)] backdrop-blur-xl"
          )}
        >
          {/* Top Specular Edge Highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
          />

          {/* Left: Brand Mark */}
          <Link
            href="/#home"
            onClick={() => {
              setActiveLink("Home");
              setMobileOpen(false);
            }}
            className="group flex items-center gap-3 pl-1 focus:outline-none"
          >
            <div className="relative isolate flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/[0.06] transition-all duration-300 group-hover:scale-105 group-hover:border-white/30 group-hover:bg-white/[0.12]">
  <Image
    src="/logo.png"
    alt="CrackConnect logo"
    width={45}
    height={45}
    className="relative z-10 h-full w-full object-contain mix-blend-screen"
  />
            </div>
            <div className="flex flex-col">
              <span className="font-[family-name:var(--font-manrope)] text-base font-extrabold tracking-tight text-white leading-none">
                Crack<span className="text-zinc-400">Connect</span>
              </span>
              <span className="mt-0.5 hidden text-[10px] font-medium tracking-[0.16em] text-zinc-500 uppercase sm:block">
                Workspace
              </span>
            </div>
          </Link>

          {/* Subtle Hairline Divider */}
          <div
            aria-hidden="true"
            className="hidden h-5 w-px bg-white/10 md:block"
          />

          {/* Center: Magnetic Navigation Rail */}
          <div
            className="hidden items-center gap-1 md:flex"
            onMouseLeave={() => setHoveredLink(null)}
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeLink === link.name;
              const isHighlighted =
                hoveredLink === link.name || (!hoveredLink && isActive);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onMouseEnter={() => setHoveredLink(link.name)}
                  onClick={() => setActiveLink(link.name)}
                  className={cn(
                    "relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                    isHighlighted
                      ? "text-white"
                      : "text-zinc-400 hover:text-white"
                  )}
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="desktop-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/12 bg-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                    />
                  )}
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="h-1 w-1 rounded-full bg-white shadow-[0_0_8px_#ffffff]" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Subtle Hairline Divider */}
          <div
            aria-hidden="true"
            className="hidden h-5 w-px bg-white/10 md:block"
          />

          {/* Right: High-Contrast White Pill CTA */}
          <div className="hidden items-center md:flex">
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen group inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pr-1.5 pl-4 text-sm font-semibold text-black shadow-[0_0_25px_rgba(255,255,255,0.18)] transition-all duration-300 hover:scale-[1.02] hover:bg-zinc-100 active:scale-[0.98]"
            >
              <span>Download</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:rotate-45">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </a>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className={cn(
              "relative flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 md:hidden",
              mobileOpen
                ? "border-white bg-white text-black"
                : "border-white/15 bg-white/[0.06] text-white hover:border-white/30 hover:bg-white/10"
            )}
          >
            <div className="flex h-4 w-4 flex-col items-end justify-center gap-1.5">
              <motion.span
                animate={
                  mobileOpen
                    ? { rotate: 45, y: 4, width: "100%" }
                    : { rotate: 0, y: 0, width: "100%" }
                }
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className="block h-[2px] rounded-full bg-current"
              />
              <motion.span
                animate={
                  mobileOpen
                    ? { rotate: -45, y: -4, width: "100%" }
                    : { rotate: 0, y: 0, width: "70%" }
                }
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className={cn(
                  "block h-[2px] rounded-full transition-colors",
                  mobileOpen ? "bg-black" : "bg-zinc-400"
                )}
              />
            </div>
          </button>
        </nav>
      </header>

      {/* Dark Glassmorphic Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-black/75 backdrop-blur-md md:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="fixed inset-x-4 top-22 z-50 overflow-hidden rounded-3xl border border-white/15 bg-zinc-950/95 p-4 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] backdrop-blur-2xl md:hidden"
            >
              <div className="space-y-1.5">
                {NAV_LINKS.map((link, index) => {
                  const Icon = link.icon;
                  const isActive = activeLink === link.name;

                  return (
                    <motion.div
                      key={link.name}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.04 * index,
                        duration: 0.25,
                        ease: "easeOut",
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => {
                          setActiveLink(link.name);
                          setMobileOpen(false);
                        }}
                        className={cn(
                          "group flex items-center justify-between rounded-2xl p-3 transition-all duration-200",
                          isActive
                            ? "bg-white/[0.08] text-white ring-1 ring-white/15"
                            : "hover:bg-white/[0.04]"
                        )}
                      >
                        <div className="flex items-center gap-3.5">
                          <div
                            className={cn(
                              "flex h-10 w-10 items-center justify-center rounded-xl border transition-colors",
                              isActive
                                ? "border-white bg-white text-black"
                                : "border-white/10 bg-white/[0.04] text-zinc-400 group-hover:border-white/25 group-hover:text-white"
                            )}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-[family-name:var(--font-manrope)] text-[15px] font-bold text-white">
                              {link.name}
                            </p>
                            <p className="text-xs text-zinc-400">
                              {link.description}
                            </p>
                          </div>
                        </div>

                        <ChevronRight className="h-4 w-4 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white" />
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Mobile CTA Card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18, duration: 0.25 }}
                className="relative mt-4 overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] p-4 text-white"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white ring-1 ring-white/15">
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-manrope)] text-sm font-bold text-white">
                      Get CrackConnect
                    </p>
                    <p className="text-xs text-zinc-400">
                      Available on Google Play
                    </p>
                  </div>
                </div>

                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="btn-sheen mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black transition-transform hover:bg-zinc-200 active:scale-[0.98]"
                >
                  <span>Download App</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}