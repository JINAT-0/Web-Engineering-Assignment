import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
  imageSrc?: string;
  imageAlt?: string;
  icon?: React.ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  action,
  imageSrc = "/images/empty-tasks.jpg",
  imageAlt = "Empty task list illustration",
  icon,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#CFDAD2] bg-white px-6 py-12 text-center",
        className
      )}
    >
      {icon ? (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E6F2ED] text-[#0E7C66]">
          {icon}
        </div>
      ) : (
        <div className="mb-4">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={180}
            height={146}
            className="h-auto w-40 object-contain"
          />
        </div>
      )}
      <h3 className="text-base font-semibold text-slate-900">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-slate-500">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
