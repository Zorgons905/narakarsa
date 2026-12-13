import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  value: number;
  min?: number;
  max?: number;
  showValue?: boolean;
  formatValue?: (val: number) => string;
}

export function Slider({
  label,
  value,
  min = 0,
  max = 100,
  showValue = true,
  formatValue,
  className,
  ...props
}: SliderProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className={cn("w-full space-y-2", className)}>
      {(label || showValue) && (
        <div className="flex items-center justify-between px-1 text-xs">
          {label && <span className="font-medium text-on-surface-muted">{label}</span>}
          {showValue && (
            <span className="rounded-full bg-tonal px-2.5 py-0.5 font-medium text-on-tonal">
              {formatValue ? formatValue(value) : value}
            </span>
          )}
        </div>
      )}

      <input
        type="range"
        min={min}
        max={max}
        value={value}
        style={{
          background: `linear-gradient(to right, var(--color-primary) ${percentage}%, var(--color-tonal) ${percentage}%)`,
        }}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-primary focus:outline-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-sm [&::-webkit-slider-thumb]:transition [&::-webkit-slider-thumb]:hover:ring-4 [&::-webkit-slider-thumb]:hover:ring-primary/20"
        {...props}
      />
    </div>
  );
}