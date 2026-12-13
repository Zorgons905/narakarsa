import { cn } from "@/lib/utils";

export function Divider({ dashed = false, className }: { dashed?: boolean; className?: string }) {
  return (
    <hr
      className={cn(
        "border-0 border-t border-outline",
        dashed ? "border-dashed" : "border-solid",
        className
      )}
    />
  );
}