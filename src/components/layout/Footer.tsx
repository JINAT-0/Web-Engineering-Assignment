import React from "react";
import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-[#DCE4DE] bg-[#EFF3F0]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-xs space-y-3">
            <Logo href="/" size="md" />
            <p className="text-sm leading-relaxed text-[#536661]">
              Plan Smart. Study Better. Stay Ahead. Built for focused university
              semesters with Next.js, TypeScript, and Supabase PostgreSQL.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#112A26]">
                Platform
              </p>
              <ul className="space-y-2 text-[#536661]">
                <li>
                  <a href="#capabilities" className="hover:text-[#0E7C66] transition-colors">
                    Capabilities
                  </a>
                </li>
                <li>
                  <a href="#workflow" className="hover:text-[#0E7C66] transition-colors">
                    Workflow
                  </a>
                </li>
                <li>
                  <Link href="/dashboard" className="hover:text-[#0E7C66] transition-colors">
                    Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#112A26]">
                Tasks
              </p>
              <ul className="space-y-2 text-[#536661]">
                <li>
                  <Link href="/tasks" className="hover:text-[#0E7C66] transition-colors">
                    All Tasks
                  </Link>
                </li>
                <li>
                  <Link href="/tasks/add" className="hover:text-[#0E7C66] transition-colors">
                    Add Task
                  </Link>
                </li>
                <li>
                  <Link href="/profile" className="hover:text-[#0E7C66] transition-colors">
                    Categories
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#112A26]">
                Account
              </p>
              <ul className="space-y-2 text-[#536661]">
                <li>
                  <Link href="/login" className="hover:text-[#0E7C66] transition-colors">
                    Sign In
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="hover:text-[#0E7C66] transition-colors">
                    Create Account
                  </Link>
                </li>
                <li>
                  <Link href="/profile" className="hover:text-[#0E7C66] transition-colors">
                    Profile
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-[#D8E1DB] pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-[#667872]">
          <p>© {new Date().getFullYear()} StudyMate. University Web Engineering Project.</p>
          <p>Protected with Supabase Auth &amp; PostgreSQL RLS.</p>
        </div>
      </div>
    </footer>
  );
}
