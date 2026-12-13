import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "filled" | "tonal" | "outlined" | "text" | "danger";
  size?: "sm" | "md" | "lg" | "icon";
}

export function Button({
  variant = "filled",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  const variants = {
    filled: "bg-primary text-white hover:bg-primary-hover shadow-xs",
    tonal: "bg-tonal text-on-tonal hover:bg-tonal-hover",
    outlined: "border border-outline-strong/40 bg-transparent text-primary hover:bg-primary/8",
    text: "bg-transparent text-primary hover:bg-primary/8",
    danger: "bg-danger text-white hover:bg-danger/90",
  };

  const sizes = {
    sm: "h-8 px-4 text-xs",
    md: "h-10 px-6 text-sm",
    lg: "h-12 px-7 text-base",
    icon: "h-10 w-10 p-0",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-colors disabled:cursor-not-allowed disabled:opacity-40",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}