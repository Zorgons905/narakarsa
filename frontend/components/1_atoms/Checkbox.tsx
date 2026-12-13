import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
}

export function Checkbox({ label, className, id, ...props }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className={cn("inline-flex cursor-pointer items-center gap-3 select-none", className)}
    >
      <input
        id={id}
        type="checkbox"
        className="h-[18px] w-[18px] rounded-[4px] border-outline-strong accent-primary focus:ring-4 focus:ring-primary/15"
        {...props}
      />
      {label && <span className="text-sm text-on-surface">{label}</span>}
    </label>
  );
}