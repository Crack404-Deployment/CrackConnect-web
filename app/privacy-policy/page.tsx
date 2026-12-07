import type { Metadata } from "next";
import {
  ShieldCheck,
  Database,
  Smartphone,
  Cpu,
  Globe,
  Trash2,
  UserCheck,
  Mail,
  Lock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | CrackConnect by Crack404",
  description:
    "Privacy Policy for CrackConnect, developed by Crack404. Learn how we collect, use, store, and protect your workspace communication and task management data.",
  robots: {
    index: true,
    follow: true,
  },
};

const SECTIONS = [
  { id: "information-we-collect", label: "01. Information We Collect" },
  { id: "permissions", label: "02. Permissions We Request" },
  { id: "how-we-use", label: "03. How We Use Your Information" },
  { id: "third-party-services", label: "04. Third-Party Services" },
  { id: "data-security", label: "05. Data Security" },
  { id: "data-retention", label: "06. Data Retention & Deletion" },
  { id: "your-rights", label: "07. Your Rights" },
  { id: "childrens-privacy", label: "08. Children’s Privacy" },
  { id: "contact-us", label: "09. Contact Us" },
];

export default function PrivacyPolicyPage() {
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
            <ShieldCheck className="h-3.5 w-3.5 text-white" />
            <span>Legal &amp; Data Safety</span>
          </div>

          <h1 className="mt-5 font-[family-name:var(--font-manrope)] text-4xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl lg:text-6xl">
            Privacy <span className="text-gradient-light">Policy</span>
          </h1>

          <p className="mt-4 text-sm font-medium text-zinc-400 sm:text-base">
            Last Updated: <span className="text-zinc-200">September 2026</span>{" "}
            <span className="mx-2 text-zinc-600">•</span> CrackConnect by{" "}
            <span className="text-zinc-200">Crack404</span>
          </p>

          <p className="mt-6 text-base leading-relaxed text-zinc-400 sm:text-lg">
            Welcome to <strong className="text-white">CrackConnect</strong>,
            developed by <strong className="text-white">Crack404</strong>. This
            Privacy Policy explains how we collect, use, store, and protect your
            information when you use our workspace communication and task
            management application.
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
              <nav aria-label="Privacy Policy sections" className="mt-4">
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
                  Data &amp; Privacy Inquiries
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

          {/* Right Policy Sections */}
          <article className="space-y-8 lg:col-span-8">
            {/* 1. Information We Collect */}
            <section
              id="information-we-collect"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <Database className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  1. Information We Collect
                </h2>
              </div>

              <div className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-4 sm:p-5">
                  <h3 className="font-semibold text-white">
                    Account &amp; Profile Data
                  </h3>
                  <p className="mt-1.5">
                    When you register or sign in, including through Google
                    Sign-In, we collect your name, email address, display name,
                    job title, role, workspace/team name, and profile picture.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-4 sm:p-5">
                  <h3 className="font-semibold text-white">
                    Workspace Content
                  </h3>
                  <p className="mt-1.5">
                    We process and store messages, replies, channel
                    participation, pinned items, comments, task descriptions,
                    daily updates, and other collaboration data required to
                    operate your workspace.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-4 sm:p-5">
                  <h3 className="font-semibold text-white">
                    Files &amp; Media
                  </h3>
                  <p className="mt-1.5">
                    Images, documents, and files that you upload in chats or
                    tasks may be stored in secure cloud storage, with a maximum
                    size of 50 MB per file, to support workspace collaboration.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-black/40 p-4 sm:p-5">
                  <h3 className="font-semibold text-white">
                    Device &amp; Security Data
                  </h3>
                  <p className="mt-1.5">
                    We may collect device platform information, push
                    notification tokens, authentication-related data, and app
                    diagnostics needed to maintain account security, deliver
                    notifications, and troubleshoot technical issues.
                  </p>
                </div>
              </div>
            </section>

            {/* 2. Permissions We Request */}
            <section
              id="permissions"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <Smartphone className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  2. Permissions We Request
                </h2>
              </div>

              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-zinc-400 sm:text-base">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>
                    <strong className="text-white">
                      Storage &amp; Photos:
                    </strong>{" "}
                    Used to let you select profile images, upload attachments,
                    and save workspace files to your device.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>
                    <strong className="text-white">Push Notifications:</strong>{" "}
                    Used to send direct message alerts, task updates, mentions,
                    and team notifications.
                  </span>
                </li>
              </ul>
            </section>

            {/* 3. How We Use Your Information */}
            <section
              id="how-we-use"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <Cpu className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  3. How We Use Your Information
                </h2>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                We use your information to provide, secure, and improve the
                CrackConnect service. This includes account authentication,
                workspace synchronization, task management, real-time
                communication, customer support, security monitoring, and
                notification delivery.
              </p>

              <div className="mt-5 rounded-2xl border border-white/15 bg-white/[0.03] px-5 py-4 text-sm font-medium text-zinc-200">
                We do not sell, rent, or trade your personal data to third
                parties for marketing purposes.
              </div>
            </section>

            {/* 4. Third-Party Services */}
            <section
              id="third-party-services"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <Globe className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  4. Third-Party Services
                </h2>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                We use trusted service providers to operate our platform,
                including:
              </p>

              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>
                    <strong className="text-white">Google Sign-In:</strong> For
                    secure account authentication.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>
                    <strong className="text-white">
                      Firebase Cloud Messaging (FCM):
                    </strong>{" "}
                    For delivering push notifications.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white" />
                  <span>
                    <strong className="text-white">Cloudinary:</strong> For
                    storing and delivering profile images and file attachments
                    over secure HTTPS connections.
                  </span>
                </li>
              </ul>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                These providers may process data only as needed to support the
                service and in accordance with their privacy and security
                practices.
              </p>
            </section>

            {/* 5. Data Security (Play Store Data Safety Clarity) */}
            <section
              id="data-security"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <Lock className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  5. Data Security
                </h2>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                We implement reasonable administrative, technical, and physical
                safeguards to protect your personal and workspace data. All data
                transmitted between the CrackConnect application and our servers
                or cloud storage providers is encrypted in transit over secure
                HTTPS connections.
              </p>
            </section>

            {/* 6. Data Retention & Deletion */}
            <section
              id="data-retention"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <Trash2 className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  6. Data Retention &amp; Deletion
                </h2>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                We retain your workspace data for as long as your account or
                organization remains active and as needed to provide the
                service. If your account is deleted, inactive for an extended
                period, or your workspace is removed, we will delete or
                anonymize personal data in accordance with our internal
                retention procedures, unless we are required by law to retain
                it. Workspace administrators may remove channels, tasks, and
                other workspace content as needed.
              </p>

              <div className="mt-5 rounded-2xl border border-white/[0.08] bg-black/40 p-4 text-sm text-zinc-400 sm:p-5">
                <p className="font-semibold text-white">
                  Requesting Account &amp; Data Deletion
                </p>
                <p className="mt-1.5">
                  To request permanent deletion of your CrackConnect account and
                  associated personal data, contact your Workspace Administrator
                  or email{" "}
                  <a
                    href="mailto:contact.support@crack404.com?subject=Account%20Deletion%20Request%20-%20CrackConnect"
                    className="font-medium text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
                  >
                    contact.support@crack404.com
                  </a>{" "}
                  with your registered email address.
                </p>
              </div>
            </section>

            {/* 7. Your Rights */}
            <section
              id="your-rights"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <UserCheck className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  7. Your Rights
                </h2>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                You may request access to the personal data we hold about you,
                request correction of inaccurate information, request deletion
                of your account or data, or withdraw consent for specific
                processing activities where consent is required. You can do this
                through your Workspace Administrator or by contacting our
                support team.
              </p>
            </section>

            {/* 8. Children's Privacy (Play Store Requirement) */}
            <section
              id="childrens-privacy"
              className="scroll-mt-28 rounded-3xl border border-white/12 bg-[var(--surface)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-white">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  8. Children’s Privacy
                </h2>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                CrackConnect is a team collaboration and workspace management
                application not directed to children under the age of 13. We do
                not knowingly collect personal information from children under
                13. If you believe a child has provided us with personal
                information, please contact us so we can promptly remove it.
              </p>
            </section>

            {/* 9. Contact Us */}
            <section
              id="contact-us"
              className="scroll-mt-28 rounded-3xl border border-white/15 bg-[var(--surface-dark)] p-6 sm:p-8"
            >
              <div className="flex items-center gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-black">
                  <Mail className="h-5 w-5" />
                </span>
                <h2 className="font-[family-name:var(--font-manrope)] text-xl font-bold tracking-[-0.02em] text-white sm:text-2xl">
                  9. Contact Us
                </h2>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                If you have questions about this Privacy Policy, your data, or
                your rights, please contact us at:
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