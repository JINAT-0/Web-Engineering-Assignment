"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, Plus, X } from "lucide-react";
import { Logo } from "./Logo";
import { Sidebar, SidebarContent } from "./Sidebar";
import { Button } from "@/components/ui/Button";

export interface AppShellProps {
  userName: string;
  userEmail: string;
  children: React.ReactNode;
}

export function AppShell({ userName, userEmail, children }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F6F7F4]">
      {/* Desktop Sidebar */}
      <Sidebar userName={userName} userEmail={userEmail} />

      {/* Mobile drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#0D211E]/60 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-[#112A26] shadow-2xl">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="absolute right-3 top-3.5 rounded-lg p-2 text-emerald-100/70 hover:bg-white/10 hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <SidebarContent
              userName={userName}
              userEmail={userEmail}
              onNavigate={() => setMobileMenuOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="lg:pl-64 flex min-h-screen flex-col">
        {/* Top bar */}
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[#DCE4DE] bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="rounded-lg p-2 text-[#536661] hover:bg-[#E9F0EC] lg:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="lg:hidden">
              <Logo href="/dashboard" size="sm" />
            </div>
            <p className="hidden lg:block text-sm font-medium text-[#536661]">
              Plan Smart. Study Better. Stay Ahead.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <Link href="/tasks/add">
              <Button size="sm" variant="accent" leftIcon={<Plus className="h-4 w-4" />}>
                <span className="hidden sm:inline">New Task</span>
                <span className="sm:hidden">Add</span>
              </Button>
            </Link>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
