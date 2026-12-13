import { Card } from "@/components/1_atoms";

export function ProfileStat({ value, label }: { value: string; label: string }) {
  return (
    <Card
      variant="outlined"
      className="flex min-w-0 flex-col items-center justify-center gap-1 px-3 py-4 text-center sm:py-5"
    >
      <strong className="text-lg font-semibold tracking-tight text-on-surface sm:text-xl">
        {value}
      </strong>
      <span className="text-xs text-on-surface-muted sm:text-sm">{label}</span>
    </Card>
  );
}
