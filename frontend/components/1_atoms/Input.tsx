import { InputHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: ReactNode;
  variant?: "outlined" | "search";
}

export function Input({
  label,
  error,
  leftIcon,
  variant = "outlined",
  className,
  ...props
}: InputProps) {
  const isSearch = variant === "search";

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="block px-1 text-xs font-medium text-on-surface-muted">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {leftIcon && (
          <span className="pointer-events-none absolute left-4 text-on-surface-muted">
            {leftIcon}
          </span>
        )}
        <input
          className={cn(
            "w-full text-sm text-on-surface placeholder:text-on-surface-muted/70 transition focus:outline-none",
            isSearch
              ? "h-12 rounded-full bg-surface-high px-5 focus:bg-white focus:shadow-md focus:ring-1 focus:ring-outline"
              : "h-11 rounded-xl border border-outline-strong/50 bg-white px-4 focus:border-2 focus:border-primary",
            leftIcon ? "pl-11" : "",
            error ? "border-danger focus:border-danger" : "",
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="px-1 text-xs text-danger">{error}</p>}
    </div>
  );
}