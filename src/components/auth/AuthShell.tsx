import React from "react";
import Link from "next/link";
import { CheckCircle2, Lock, Sparkles } from "lucide-react";
import { Logo } from "@/components/layout/Logo";

export interface AuthShellProps {
  title: string;
  subtitle: string;
  footerText: string;
  footerLinkLabel: string;
  footerLinkHref: string;
  children: React.ReactNode;
}

export function AuthShell({
  title,
  subtitle,
  footerText,
  footerLinkLabel,
  footerLinkHref,
  children,
}: AuthShellProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#F6F7F4]">
      {/* Form side */}
      <div className="flex flex-col justify-between px-6 py-8 sm:px-12 lg:col-span-7 xl:col-span-6 lg:px-16">
        <div>
          <Logo href="/" size="md" />
        </div>

        <div className="mx-auto w-full max-w-md py-10">
          <div className="mb-8 space-y-2">
            <p className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F2ED] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0E7C66]">
              <Sparkles className="h-3 w-3" />
              Student Workspace
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#112A26]">
              {title}
            </h1>
            <p className="text-sm text-[#536661]">{subtitle}</p>
          </div>

          <div className="rounded-2xl border border-[#DCE4DE] bg-white p-6 sm:p-7 shadow-[0_8px_28px_rgba(17,42,38,0.05)]">
            {children}
          </div>

          <p className="mt-6 text-center text-sm text-[#536661]">
            {footerText}{" "}
            <Link
              href={footerLinkHref}
              className="font-semibold text-[#0E7C66] hover:text-[#0B6654] underline-offset-4 hover:underline"
            >
              {footerLinkLabel}
            </Link>
          </p>
        </div>

        <p className="text-xs text-[#667872]">
          Plan Smart. Study Better. Stay Ahead.
        </p>
      </div>

      {/* Deep Forest Architectural Panel */}
      <div className="hidden lg:flex lg:col-span-5 xl:col-span-6 relative overflow-hidden bg-[#112A26] p-12 flex-col justify-between text-white">
        {/* Subtle grid & emerald glow */}
        <div
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }}
        />
        <div className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#0E7C66]/40 blur-3xl" />

        <div className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-emerald-100">
          <Lock className="h-3.5 w-3.5 text-emerald-300" />
          SQLite Database • Scrypt Auth • Isolated Sessions
        </div>

        <div className="relative z-10 space-y-6 my-auto py-8">
          <h2 className="font-display text-4xl font-extrabold leading-tight tracking-tight">
            One calm system for every course, lab, and deadline.
          </h2>
          <p className="text-sm leading-relaxed text-emerald-100/75 max-w-md">
            Keep your entire semester structured inside a real relational SQLite
            database with zero external setup required.
          </p>
          <ul className="space-y-3 pt-2 text-sm text-emerald-50/90">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
              Instant task CRUD backed by SQLite
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
              Priority flags &amp; automatic overdue detection
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
              Strict per-user data isolation on every query
            </li>
          </ul>
        </div>

        <div className="relative z-10 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
          <div className="flex items-center justify-between text-xs text-emerald-100/80 mb-2">
            <span>Semester Completion Demo</span>
            <span className="font-bold text-emerald-300">78%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-[78%] rounded-full bg-emerald-400" />
          </div>
        </div>
      </div>
    </div>
  );
}
