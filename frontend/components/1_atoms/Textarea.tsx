import { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({
  label,
  error,
  className,
  rows = 3,
  ...props
}: TextareaProps) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="block px-1 text-xs font-medium text-on-surface-muted">
          {label}
        </label>
      )}
      <textarea
        rows={rows}
        className={cn(
          "w-full rounded-xl border border-outline-strong/50 bg-white px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-muted/70 focus:border-2 focus:border-primary focus:outline-none",
          error ? "border-danger focus:border-danger" : "",
          className
        )}
        {...props}
      />
      {error && <p className="px-1 text-xs text-danger">{error}</p>}
    </div>
  );
}