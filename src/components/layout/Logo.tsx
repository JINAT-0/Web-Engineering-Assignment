import React from "react";
import Link from "next/link";
import { Compass } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LogoProps {
  href?: string;
  size?: "sm" | "md" | "lg";
  inverted?: boolean;
  className?: string;
}

export function Logo({
  href = "/",
  size = "md",
  inverted = false,
  className,
}: LogoProps) {
  const iconBox =
    size === "sm"
      ? "h-7 w-7 rounded-lg"
      : size === "lg"
      ? "h-10 w-10 rounded-xl"
      : "h-8 w-8 rounded-lg";
  const iconSize = size === "sm" ? "h-4 w-4" : "h-4.5 w-4.5";
  const textSize =
    size === "sm" ? "text-base" : size === "lg" ? "text-2xl" : "text-lg";

  const content = (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        className={cn(
          "flex items-center justify-center shadow-xs",
          inverted
            ? "bg-emerald-400/20 text-emerald-300 border border-emerald-400/30"
            : "bg-[#112A26] text-[#34D399]",
          iconBox
        )}
      >
        <Compass className={iconSize} aria-hidden="true" />
      </span>
      <span
        className={cn(
          "font-display font-extrabold tracking-tight",
          inverted ? "text-white" : "text-[#112A26]",
          textSize
        )}
      >
        study
        <span className={inverted ? "text-emerald-300" : "text-[#0E7C66]"}>
          mate
        </span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E7C66] rounded-lg"
    >
      {content}
    </Link>
  );
}
