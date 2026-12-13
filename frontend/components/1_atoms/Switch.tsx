import { cn } from "@/lib/utils";
import { LayoutGrid, List } from "lucide-react";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

export function Switch({ checked, onChange, label, disabled }: SwitchProps) {
  return (
    <div
      role="group"
      aria-label={label ?? "Pilih tampilan"}
      className="inline-flex items-center gap-1 rounded-full border border-outline-strong/30 p-1"
    >
      <button
        type="button"
        aria-label="Tampilan kartu"
        aria-pressed={!checked}
        disabled={disabled}
        onClick={() => onChange(false)}
        className={cn(
          "inline-flex h-10 w-10 flex-col items-center justify-center gap-0.5 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40",
          !checked
            ? "bg-primary text-white shadow-sm"
            : "text-on-surface-muted hover:text-on-surface",
        )}
      >
        <LayoutGrid aria-hidden="true" className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Tampilan ringkas"
        aria-pressed={checked}
        disabled={disabled}
        onClick={() => onChange(true)}
        className={cn(
          "inline-flex h-10 w-10 flex-col items-center justify-center gap-0.5 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-40",
          checked
            ? "bg-primary text-white shadow-sm"
            : "text-on-surface-muted hover:text-on-surface",
        )}
      >
        <List aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  );
}