import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "tonal" | "blue" | "success" | "warning" | "danger";
  className?: string;
}

export function Badge({
  children,
  variant = "tonal",
  className,
}: BadgeProps) {
  const variants = {
    tonal: "bg-surface-high text-on-surface-muted",
    blue: "bg-tonal text-on-tonal",
    success: "bg-success-container text-on-surface",
    warning: "bg-warning-container text-on-surface",
    danger: "bg-danger-container text-danger",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg px-3 py-1 text-xs font-medium",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}