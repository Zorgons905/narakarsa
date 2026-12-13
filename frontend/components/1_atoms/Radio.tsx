import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  description?: string;
}

export function Radio({
  label,
  description,
  className,
  id,
  ...props
}: RadioProps) {
  return (
    <label
      htmlFor={id}
      className={cn(
        "inline-flex cursor-pointer items-start gap-3 select-none",
        props.disabled && "cursor-not-allowed opacity-40",
        className
      )}
    >
      <input
        id={id}
        type="radio"
        className="mt-0.5 h-[18px] w-[18px] border-outline-strong accent-primary focus:ring-4 focus:ring-primary/15"
        {...props}
      />
      {(label || description) && (
        <div className="leading-tight">
          {label && <span className="block text-sm text-on-surface">{label}</span>}
          {description && (
            <span className="mt-0.5 block text-xs text-on-surface-muted">{description}</span>
          )}
        </div>
      )}
    </label>
  );
}