import { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
}

export function Select({
  label,
  options,
  placeholder,
  error,
  className,
  ...props
}: SelectProps) {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="block px-1 text-xs font-medium text-on-surface-muted">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          className={cn(
            "h-11 w-full appearance-none rounded-xl border border-outline-strong/50 bg-white px-4 pr-10 text-sm text-on-surface focus:border-2 focus:border-primary focus:outline-none",
            error ? "border-danger focus:border-danger" : "",
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-on-surface-muted" />
      </div>
      {error && <p className="px-1 text-xs text-danger">{error}</p>}
    </div>
  );
}