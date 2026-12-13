import { ReactNode } from "react";
import { Button } from "../1_atoms";

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl bg-surface px-6 py-10 text-center">
      {icon && (
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-tonal text-on-tonal">
          {icon}
        </div>
      )}
      <h3 className="text-sm font-semibold text-on-surface">{title}</h3>
      {description && (
        <p className="mt-1 max-w-xs text-xs text-on-surface-muted">{description}</p>
      )}
      {actionLabel && onAction && (
        <Button variant="tonal" size="sm" onClick={onAction} className="mt-4">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}