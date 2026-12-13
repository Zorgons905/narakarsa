import { Pin } from "lucide-react";
import { Badge, Card } from "../1_atoms";
import { DropdownMenu, MenuItem } from "./DropdownMenu";
import { cn } from "@/lib/utils";

interface OrderCardProps {
  title: string;
  orderTime: string;
  username: string;
  metaLabel: string;
  status: string;
  statusVariant?: "tonal" | "blue" | "success" | "warning" | "danger";
  isPinned?: boolean;
  onTogglePin?: () => void;
  menuItems?: MenuItem[];
}

export function OrderCard({
  title,
  orderTime,
  username,
  metaLabel,
  status,
  statusVariant = "blue",
  isPinned,
  onTogglePin,
  menuItems = [],
}: OrderCardProps) {
  return (
    <Card className="bg-surface-high p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-on-surface">{title}</h3>
          <p className="text-xs text-on-surface-muted">{orderTime}</p>
        </div>

        <div className="flex items-center">
          {onTogglePin ? (
            <button
              type="button"
              onClick={onTogglePin}
              aria-label="Pin pesanan"
              className={cn(
                "rounded-full p-1.5 transition hover:bg-surface",
                isPinned ? "text-primary" : "text-on-surface-muted"
              )}
            >
              <Pin className={cn("h-4 w-4", isPinned && "fill-current")} />
            </button>
          ) : isPinned ? (
            <span className="p-1.5 text-primary" aria-label="Pesanan dipin" role="img">
              <Pin className="h-4 w-4 fill-current" />
            </span>
          ) : null}
          {menuItems.length > 0 && <DropdownMenu items={menuItems} />}
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between gap-2">
        <span className="text-xs font-medium text-on-surface-muted">@{username}</span>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[11px] text-on-surface-muted">{metaLabel}</span>
          <Badge variant={statusVariant}>{status}</Badge>
        </div>
      </div>
    </Card>
  );
}