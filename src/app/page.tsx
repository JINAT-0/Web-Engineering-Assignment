import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  Clock,
  Filter,
  FolderKanban,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

const BARS = [
  { label: "Mon", height: "42%" },
  { label: "Tue", height: "64%" },
  { label: "Wed", height: "54%" },
  { label: "Thu", height: "86%" },
  { label: "Fri", height: "72%" },
  { label: "Sat", height: "48%" },
  { label: "Sun", height: "92%" },
];

const WORKFLOW = [
  {
    step: "01",
    title: "Create your account",
    description:
      "Sign up with email and password. StudyMate provisions your personal profile and 5 starter academic categories automatically.",
  },
  {
    step: "02",
    title: "Capture & prioritize coursework",
    description:
      "Add assignments, lab reports, exams, and group projects with descriptions, exact deadlines, categories, and priority levels.",
  },
  {
    step: "03",
    title: "Ship every deadline on time",
    description:
      "Search instantly, filter overdue or high-priority work, toggle completed tasks, and watch real database statistics update live.",
  },
];

export default async function LandingPage() {
  let isAuthenticated = false;
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    isAuthenticated = Boolean(user);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F4] text-[#112A26]">
      <Navbar isAuthenticated={isAuthenticated} />

      <main className="flex-1">
        {/* Architectural Dot-Grid Hero */}
        <section className="relative overflow-hidden">
          <div className="bg-dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_80%)]" />
          <div
            className="pointer-events-none absolute left-1/2 top-0 h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-emerald-300/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              {/* Left Copy */}
              <div className="lg:col-span-6 space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#C5E0D5] bg-white px-3.5 py-1 text-xs font-semibold text-[#0E7C66] shadow-2xs">
                  <span className="h-2 w-2 rounded-full bg-[#10B981]" />
                  Plan Smart. Study Better. Stay Ahead.
                </span>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-extrabold leading-[1.06] tracking-tight text-[#112A26]">
                  Master every{" "}
                  <span className="relative inline-block text-[#0E7C66]">
                    deadline
                    <svg
                      viewBox="0 0 220 14"
                      fill="none"
                      aria-hidden="true"
                      className="absolute -bottom-1 left-0 w-full h-3 text-[#34D399]"
                    >
                      <path
                        d="M3 10.5C58 2.5 148 1.5 217 9.5"
                        stroke="currentColor"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>
                  , without the chaos.
                </h1>

                <p className="max-w-lg text-base leading-relaxed text-[#536661]">
                  StudyMate is an academic task studio built for university
                  students—uniting deadlines, priorities, categories, and live
                  PostgreSQL progress inside one fast, focused workspace.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link href={isAuthenticated ? "/dashboard" : "/register"}>
                    <Button
                      size="lg"
                      variant="primary"
                      rightIcon={<ArrowRight className="h-4 w-4" />}
                    >
                      {isAuthenticated ? "Open Dashboard" : "Start Free Workspace"}
                    </Button>
                  </Link>
                  <Link href="/login">
                    <Button size="lg" variant="outline">
                      Sign In
                    </Button>
                  </Link>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-[#536661]">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0E7C66]" />
                    Real PostgreSQL CRUD
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0E7C66]" />
                    Supabase Auth + RLS
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#0E7C66]" />
                    Mobile Ready
                  </span>
                </div>
              </div>

              {/* Right: Original Live Semester Bento Collage */}
              <div className="lg:col-span-6">
                <div className="grid grid-cols-12 gap-3.5">
                  {/* Top wide framed AI visual */}
                  <div className="col-span-12 overflow-hidden rounded-3xl border border-[#DCE4DE] bg-white p-2 shadow-[0_16px_44px_rgba(17,42,38,0.09)]">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-[#E6F2ED]">
                      <Image
                        src="/images/hero-studymate.jpg"
                        alt="StudyMate modern student workspace dashboard"
                        fill
                        className="object-cover"
                        priority
                      />
                    </div>
                  </div>

                  {/* Bottom left: Deep Forest Circular Progress Card */}
                  <div className="col-span-6 sm:col-span-5 rounded-3xl bg-[#112A26] p-5 text-white shadow-[0_12px_30px_rgba(17,42,38,0.16)] flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">
                        Progress
                      </span>
                      <Sparkles className="h-3.5 w-3.5 text-emerald-300" />
                    </div>
                    <div className="my-3 flex items-center gap-3">
                      <svg viewBox="0 0 64 64" className="h-14 w-14 shrink-0">
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          stroke="rgba(255,255,255,0.14)"
                          strokeWidth="7"
                          fill="none"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="26"
                          stroke="#34D399"
                          strokeWidth="7"
                          fill="none"
                          strokeLinecap="round"
                          strokeDasharray="137 164"
                          transform="rotate(-90 32 32)"
                        />
                      </svg>
                      <div>
                        <p className="font-display text-2xl font-extrabold leading-none">
                          84%
                        </p>
                        <p className="mt-1 text-[11px] text-emerald-100/70">
                          Sample pace
                        </p>
                      </div>
                    </div>
                    <p className="text-[11px] text-emerald-100/65">
                      Live stats load from your DB after login.
                    </p>
                  </div>

                  {/* Bottom right: Compact Deadline & Priority Widget */}
                  <div className="col-span-6 sm:col-span-7 animate-soft-rise rounded-3xl border border-[#DCE4DE] bg-white p-5 shadow-[0_12px_30px_rgba(17,42,38,0.07)] flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#536661]">
                        Priority Queue
                      </span>
                      <span className="rounded-full bg-[#FDEEEB] px-2 py-0.5 text-[10px] font-bold text-[#C13427]">
                        High
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between rounded-xl bg-[#F6F7F4] px-3 py-2 text-xs">
                        <span className="font-semibold text-[#112A26] truncate pr-2">
                          ER Diagram Draft
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#C13427] font-semibold shrink-0">
                          <Clock className="h-3 w-3" />
                          Tomorrow
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl bg-[#F6F7F4] px-3 py-2 text-xs">
                        <span className="font-semibold text-[#112A26] truncate pr-2">
                          OS Lab Report 4
                        </span>
                        <span className="text-[#0E7C66] font-semibold shrink-0">
                          Completed
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Asymmetric 12-Column Bento Capabilities Grid */}
        <section id="capabilities" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#0E7C66]">
                Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#112A26]">
                Engineered for real university life
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#536661]">
              Every control writes directly to PostgreSQL—no mock arrays, no
              localStorage shortcuts.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            {/* Wide 7-col Dark Analytics Card */}
            <div className="md:col-span-7 rounded-3xl bg-[#112A26] p-7 text-white shadow-sm flex flex-col justify-between gap-8">
              <div className="space-y-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                  <BarChart3 className="h-5 w-5" />
                </span>
                <h3 className="font-display text-2xl font-bold pt-2">
                  Live Academic Command Center
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-emerald-100/75">
                  Instant counts for total, pending, completed, and overdue
                  tasks calculated dynamically from your PostgreSQL rows.
                </p>
              </div>

              <div className="grid grid-cols-7 items-end gap-2 h-28 rounded-2xl bg-white/5 border border-white/10 p-4">
                {BARS.map((bar) => (
                  <div key={bar.label} className="flex h-full flex-col items-center justify-end gap-1.5">
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-[#0E7C66] to-[#34D399]"
                      style={{ height: bar.height }}
                    />
                    <span className="text-[10px] text-emerald-100/60">
                      {bar.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 5-col Search & Filters Card */}
            <div className="md:col-span-5 rounded-3xl border border-[#DCE4DE] bg-white p-7 flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E6F2ED] text-[#0E7C66]">
                  <Filter className="h-5 w-5" />
                </span>
                <h3 className="font-display text-xl font-bold pt-2 text-[#112A26]">
                  Precision Search &amp; Filters
                </h3>
                <p className="text-sm leading-relaxed text-[#536661]">
                  Locate any task by title and narrow by status, priority level,
                  category, or soonest deadline in one click.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-[#FDEEEB] px-3 py-1 text-xs font-semibold text-[#C13427]">
                  High Priority
                </span>
                <span className="rounded-full bg-[#E6F2ED] px-3 py-1 text-xs font-semibold text-[#0E7C66]">
                  In Progress
                </span>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                  Due Soon
                </span>
                <span className="rounded-full bg-[#EEF2EF] px-3 py-1 text-xs font-semibold text-[#354B45]">
                  Overdue
                </span>
              </div>
            </div>

            {/* 4-col Deadline Radar Card */}
            <div className="md:col-span-4 rounded-3xl bg-[#E6F2ED] border border-[#CFE3DA] p-6 space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0E7C66] shadow-2xs">
                <CalendarClock className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-bold text-[#112A26]">
                Deadline Radar
              </h3>
              <p className="text-sm leading-relaxed text-[#3F5951]">
                Relative countdowns show hours left and automatically flag
                overdue assignments before they snowball.
              </p>
            </div>

            {/* 4-col Custom Categories Card */}
            <div className="md:col-span-4 rounded-3xl border border-[#DCE4DE] bg-white p-6 space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDEEEB] text-[#E05A47]">
                <FolderKanban className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-bold text-[#112A26]">
                Flexible Categories
              </h3>
              <p className="text-sm leading-relaxed text-[#536661]">
                Start with Assignments, Exams, Projects, Labs, and Reading—then
                add custom courses inside Profile.
              </p>
            </div>

            {/* 4-col Security Card */}
            <div className="md:col-span-4 rounded-3xl border border-[#DCE4DE] bg-white p-6 space-y-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2EF] text-[#112A26]">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <h3 className="font-display text-lg font-bold text-[#112A26]">
                Row-Level Privacy
              </h3>
              <p className="text-sm leading-relaxed text-[#536661]">
                PostgreSQL RLS policies strictly isolate every student&apos;s
                profile, categories, and tasks at the database layer.
              </p>
            </div>
          </div>
        </section>

        {/* Full-Width Dark Forest Horizontal Workflow Band */}
        <section id="workflow" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-[#0F2622] px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-14">
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-400/15 blur-3xl" />

            <div className="relative z-10 max-w-2xl space-y-2.5 mb-12">
              <p className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                From Syllabus to Submitted
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                Three steps to a calmer semester
              </h2>
            </div>

            <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {WORKFLOW.map((item, idx) => (
                <div key={item.step} className="relative space-y-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-400/15 border border-emerald-300/30 font-display text-sm font-bold text-emerald-300">
                      {item.step}
                    </span>
                    {idx < WORKFLOW.length - 1 && (
                      <div className="hidden md:block h-px flex-1 bg-gradient-to-r from-emerald-400/40 to-transparent" />
                    )}
                  </div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-emerald-100/70">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Split Bottom CTA with AI Empty-State Illustration */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 rounded-[2rem] border border-[#DCE4DE] bg-white p-8 shadow-sm sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#112A26]">
                Ready to organize your next deadline?
              </h2>
              <p className="max-w-lg text-base text-[#536661]">
                Create your StudyMate account in seconds and start managing
                assignments, labs, and exam milestones in one secure dashboard.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/register">
                  <Button
                    size="lg"
                    variant="accent"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Create Free Account
                  </Button>
                </Link>
                <Link href="/login">
                  <Button size="lg" variant="outline">
                    Sign In
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center">
              <div className="overflow-hidden rounded-2xl border border-[#E6F2ED] bg-white p-3 shadow-xs">
                <Image
                  src="/images/empty-tasks.jpg"
                  alt="Clean checklist illustration representing a fresh start in StudyMate"
                  width={260}
                  height={260}
                  className="h-52 w-52 object-contain rounded-xl sm:h-60 sm:w-60"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
