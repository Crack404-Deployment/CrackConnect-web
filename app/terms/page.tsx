import type { Metadata } from "next";
import {
  FileText,
  Users,
  UploadCloud,
  KeyRound,
  Activity,
  Copyright,
  AlertTriangle,
  RefreshCw,
  Mail,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions | CrackConnect by Crack404",
  description:
    "Terms and Conditions for using CrackConnect, developed by Crack404. Review workspace roles, acceptable use, file upload limits, intellectual property, and liability terms.",
  robots: {
    index: true,
    follow: true,
  },
};

const SECTIONS = [
  { id: "workspace-roles", label: "01. Workspace Roles & Administration" },
  { id: "acceptable-use", label: "02. Acceptable Use & File Uploads" },
  { id: "content-security", label: "03. Your Content & Account Security" },
  { id: "service-availability", label: "04. Service Availability" },
  { id: "intellectual-property", label: "05. Intellectual Property" },
  { id: "limitation-of-liability", label: "06. Limitation of Liability" },
  { id: "changes-to-terms", label: "07. Changes to These Terms" },
  { id: "contact-information", label: "08. Contact Information" },
];

export default function TermsPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black pt-10 pb-24 text-white sm:pt-36 sm:pb-32">
      {/* Ambient Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.07)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <header className="max-w-3xl border-b border-white/10 pb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-zinc-300">
            <FileText className="h-3.5 w-3.5 text-white" />
            <span>Legal Agreement</span>
          </div>

          <h1 className="mt-5 font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            Terms &amp; <span className="text-gradient-light">Conditions</span>
          </h1>

          <p className="mt-4 text-sm font-medium text-zinc-400 sm:text-base">
            Last Updated: <span className="text-zinc-200">September 2026</span>{" "}
            <span className="mx-2 text-zinc-600">•</span> CrackConnect by{" "}
            <span className="text-zinc-200">Crack404</span>
          </p>

          <p className="mt-6 text-base leading-relaxed text-zinc-400 sm:text-lg">
            By downloading, accessing, or using{" "}
            <strong className="text-white">CrackConnect</strong>, you agree to
            be bound by these Terms and Conditions. If you do not agree with any
            part of these terms, you may not use the application.
          </p>
        </header>

        {/* Main Content Grid */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Sticky Table of Contents */}
          <aside className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
            <div className="rounded-3xl border border-white/12 bg-[var(--surface)] p-6">
              <p className="text-xs font-bold tracking-[0.18em] text-zinc-500 uppercase">
                On this page
              </p>
              <nav aria-label="Terms and Conditions sections" className="mt-4">
                <ul className="space-y-1">
                  {SECTIONS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-xl px-3 py-2 text-sm font-medium text-zinc-400 transition-colors duration-200 hover:bg-white/[0.05] hover:text-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold text-white">
                  Legal &amp; Support Inquiries
                </p>
                <a
                  href="mailto:contact.support@crack404.com"
                  className="mt-1 inline-block text-xs text-zinc-400 underline decoration-white/25 underline-offset-4 transition-colors hover:text-white hover:decoration-white"
                >
                  contact.support@crack404.com
                </a>
              </div>
            </div>
          </aside>

          {/* Right Terms Sections */}
          <article className="space-y-8 lg:col-span-8">
            {/* 1. Workspace Roles & Administration */}
            <section
              id="workspace-roles"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <Users className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  1. Workspace Roles &amp; Administration
                </h2>
              </div>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-4 sm:p-5">
                  <h3 className="font-semibold text-white">
                    Administrators &amp; Team Leaders
                  </h3>
                  <p className="mt-1.5">
                    Users with admin or team leader privileges may manage team
                    settings, create or delete channels, assign tasks, and add
                    or remove workspace members.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-4 sm:p-5">
                  <h3 className="font-semibold text-white">Team Members</h3>
                  <p className="mt-1.5">
                    Standard members must accept assigned tasks to participate
                    in task threads and may only edit their own messages within
                    a reasonable time period as configured by the workspace.
                  </p>
                </div>
              </div>
            </section>

            {/* 2. Acceptable Use & File Uploads */}
            <section
              id="acceptable-use"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <UploadCloud className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  2. Acceptable Use &amp; File Uploads
                </h2>
              </div>

              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>
                    You agree to use CrackConnect solely for lawful and
                    authorized business and team collaboration purposes.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>
                    File uploads in chats and tasks are limited to a maximum
                    size of <strong className="text-white">50 MB</strong> per
                    file.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>
                    You must not upload malicious software, unauthorized
                    copyrighted material, unlawful content, or any content that
                    infringes the rights of others.
                  </span>
                </li>
              </ul>
            </section>

            {/* 3. Your Content & Account Security */}
            <section
              id="content-security"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <KeyRound className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  3. Your Content &amp; Account Security
                </h2>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                You retain ownership of any content you submit to the service.
                By using CrackConnect, you grant us the right to store, process,
                and display that content as needed to provide the service. You
                are responsible for maintaining the confidentiality of your
                login credentials and verification codes, and any activity
                occurring under your account remains your responsibility.
              </p>
            </section>

            {/* 4. Service Availability */}
            <section
              id="service-availability"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <Activity className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  4. Service Availability
                </h2>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Crack404 strives to keep real-time messaging, task management,
                and workspace features available at all times, but we do not
                guarantee uninterrupted, error-free, or completely secure
                operation. Scheduled maintenance, software updates, or network
                interruptions may temporarily limit access or affect
                performance.
              </p>
            </section>

            {/* 5. Intellectual Property */}
            <section
              id="intellectual-property"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <Copyright className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  5. Intellectual Property
                </h2>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                CrackConnect and all associated software, design elements,
                branding, and content remain the intellectual property of
                Crack404, except for user-submitted content, which remains your
                property. You may not copy, redistribute, or misuse the
                application or its materials without prior written
                authorization.
              </p>
            </section>

            {/* 6. Limitation of Liability */}
            <section
              id="limitation-of-liability"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <AlertTriangle className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  6. Limitation of Liability
                </h2>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                Crack404 shall not be held liable for any indirect, incidental,
                or consequential damages arising from data loss, unauthorized
                access to your workspace, service interruptions, or any other
                issue related to the use of the application, except where
                prohibited by applicable law.
              </p>
            </section>

            {/* 7. Changes to These Terms */}
            <section
              id="changes-to-terms"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <RefreshCw className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  7. Changes to These Terms
                </h2>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                We may update these Terms from time to time. Continued use of
                CrackConnect after changes are posted constitutes your
                acceptance of the revised terms.
              </p>
            </section>

            {/* 8. Contact Information */}
            <section
              id="contact-information"
              className="scroll-mt-28 rounded-3xl border border-white/15 bg-[var(--surface-dark)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-black">
                  <Mail className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  8. Contact Information
                </h2>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                For legal inquiries or support regarding these Terms, contact us
                at:
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href="mailto:contact.support@crack404.com"
                  className="inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/30 hover:bg-white hover:text-black"
                >
                  <Mail className="h-4 w-4" />
                  <span>contact.support@crack404.com</span>
                </a>

                <span className="text-xs font-bold tracking-[0.18em] text-zinc-500 uppercase">
                  Developed by Crack404
                </span>
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}