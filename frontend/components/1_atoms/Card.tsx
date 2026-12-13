import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  variant?: "tonal" | "elevated" | "outlined";
  className?: string;
}

export function Card({ children, variant = "tonal", className }: CardProps) {
  const variants = {
    tonal: "bg-surface",
    elevated: "bg-white shadow-sm",
    outlined: "bg-white border border-outline",
  };

  return (
    <div className={cn("rounded-3xl p-5", variants[variant], className)}>
      {children}
    </div>
  );
}