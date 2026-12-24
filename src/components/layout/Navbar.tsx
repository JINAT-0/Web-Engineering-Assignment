import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";

export function Navbar({ isAuthenticated = false }: { isAuthenticated?: boolean }) {
  return (
    <div className="sticky top-0 z-40 px-4 pt-3 sm:px-6 lg:px-8">
      <header className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-[#DCE4DE]/90 bg-white/85 px-4 shadow-[0_6px_24px_rgba(17,42,38,0.06)] backdrop-blur-md sm:px-5">
        <Logo href="/" size="sm" />

        <nav
          className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-wide text-[#536661]"
          aria-label="Primary navigation"
        >
          <a href="#capabilities" className="hover:text-[#112A26] transition-colors">
            Capabilities
          </a>
          <a href="#workflow" className="hover:text-[#112A26] transition-colors">
            How It Runs
          </a>
          <Link
            href={isAuthenticated ? "/tasks" : "/login"}
            className="hover:text-[#112A26] transition-colors"
          >
            Tasks
          </Link>
          <Link
            href={isAuthenticated ? "/dashboard" : "/register"}
            className="hover:text-[#112A26] transition-colors"
          >
            Dashboard
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <Link href="/dashboard">
              <Button size="sm" rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}>
                Open App
              </Button>
            </Link>
          ) : (
            <>
              <Link
                href="/login"
                className="hidden sm:inline-flex px-3 py-1.5 text-xs font-semibold text-[#536661] hover:text-[#112A26] transition-colors"
              >
                Sign in
              </Link>
              <Link href="/register">
                <Button size="sm" rightIcon={<ArrowUpRight className="h-3.5 w-3.5" />}>
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>
      </header>
    </div>
  );
}
