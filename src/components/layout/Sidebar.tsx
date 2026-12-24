"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CheckSquare,
  PlusCircle,
  UserCircle,
  LogOut,
} from "lucide-react";
import { Logo } from "./Logo";
import { Avatar } from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";
import { logoutAction } from "@/lib/actions/auth";

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/tasks", label: "All Tasks", icon: CheckSquare },
  { href: "/tasks/add", label: "Add Task", icon: PlusCircle },
  { href: "/profile", label: "Profile", icon: UserCircle },
] as const;

export interface SidebarProps {
  userName: string;
  userEmail: string;
  onNavigate?: () => void;
}

export function SidebarContent({
  userName,
  userEmail,
  onNavigate,
}: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/tasks") {
      return pathname === "/tasks" || pathname.startsWith("/tasks/edit");
    }
    return pathname === href;
  };

  return (
    <div className="flex h-full flex-col bg-[#112A26] text-white">
      <div className="flex h-16 items-center border-b border-white/10 px-5">
        <Logo href="/dashboard" size="md" inverted />
      </div>

      <nav className="flex-1 space-y-1 p-3" aria-label="Main navigation">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-[#0E7C66] text-white shadow-xs"
                  : "text-emerald-50/75 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon
                className={cn(
                  "h-4.5 w-4.5 shrink-0",
                  active ? "text-emerald-200" : "text-emerald-200/60"
                )}
                aria-hidden="true"
              />
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-3 space-y-2">
        <Link
          href="/profile"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl p-2.5 hover:bg-white/10 transition-colors"
        >
          <Avatar
            name={userName}
            size="sm"
            className="bg-emerald-400/20 text-emerald-200 border-emerald-400/30"
          />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-white">
              {userName}
            </p>
            <p className="truncate text-xs text-emerald-100/60">{userEmail}</p>
          </div>
        </Link>

        <form action={logoutAction}>
          <button
            type="submit"
            className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2 text-sm font-medium text-emerald-50/75 transition-colors hover:bg-red-500/20 hover:text-red-200 cursor-pointer"
          >
            <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Log out</span>
          </button>
        </form>
      </div>
    </div>
  );
}

export function Sidebar({ userName, userEmail }: SidebarProps) {
  return (
    <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:flex lg:w-64 lg:flex-col bg-[#112A26] z-30">
      <SidebarContent userName={userName} userEmail={userEmail} />
    </aside>
  );
}
