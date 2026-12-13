import {
  CalendarDays,
  Check,
  MapPin,
  PackageCheck,
  Truck,
  X,
  type LucideIcon,
} from "lucide-react";
import { Badge, Button, Card } from "@/components/1_atoms";
import {
  ORDER_STATUS_LABELS,
  type BoardOrder,
  type OrderAction,
  type OrderStatus,
  type OrderView,
} from "@/lib/order-types";

const STATUS_VARIANTS: Record<
  OrderStatus,
  "tonal" | "blue" | "success" | "warning" | "danger"
> = {
  unconfirmed: "warning",
  processed: "blue",
  inTransit: "blue",
  delivered: "blue",
  finished: "warning",
  fulfilled: "success",
  declined: "danger",
};

interface OrderCardAction {
  action: OrderAction;
  label: string;
  variant: "filled" | "tonal" | "danger";
  icon: LucideIcon;
}

function getActions(order: BoardOrder, view: OrderView): OrderCardAction[] {
  if (view === "customerOrders") {
    if (order.status === "unconfirmed") {
      return [
        { action: "confirm", label: "Konfirmasi", variant: "filled", icon: Check },
        { action: "decline", label: "Tolak", variant: "danger", icon: X },
      ];
    }

    if (order.status === "processed") {
      return order.deliveryMethod === "Pengiriman kurir"
        ? [{ action: "startDelivery", label: "Mulai pengiriman", variant: "filled", icon: Truck }]
        : [{ action: "complete", label: "Tandai selesai", variant: "filled", icon: PackageCheck }];
    }

    if (order.status === "inTransit") {
      return [{ action: "markDelivered", label: "Tandai terkirim", variant: "tonal", icon: PackageCheck }];
    }
  }

  if (view === "myOrders" && order.status === "delivered") {
    return [{ action: "complete", label: "Konfirmasi diterima", variant: "filled", icon: Check }];
  }

  if (order.status === "finished" && order.paymentMethod === "Bayar di tempat") {
    return [{ action: "confirmPayment", label: "Konfirmasi pembayaran", variant: "filled", icon: Check }];
  }

  return [];
}

const formatCurrency = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export function OrderBoardCard({
  order,
  view,
  onAction,
}: {
  order: BoardOrder;
  view: OrderView;
  onAction: (orderId: string, action: OrderAction) => void;
}) {
  const actions = getActions(order, view);
  const partyLabel = view === "customerOrders" ? "Pelanggan" : "Penyedia";

  return (
    <Card variant="outlined" className="p-0 shadow-sm">
      <article className="p-4">
        <div className="flex items-center justify-between gap-2">
          <Badge variant={STATUS_VARIANTS[order.status]} className="rounded-full px-2.5 py-1">
            <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
            {ORDER_STATUS_LABELS[order.status]}
          </Badge>
          <span className="shrink-0 text-[11px] font-medium text-on-surface-muted">
            {order.id}
          </span>
        </div>

        <div className="mt-3">
          <h3 className="text-sm font-semibold leading-snug text-on-surface">
            {order.eventName}
          </h3>
          <p className="mt-1 text-xs text-on-surface-muted">{order.serviceName}</p>
          <p className="mt-2 text-xs text-on-surface-muted">
            {partyLabel}: <span className="font-medium text-on-surface">{order.otherParty}</span>
          </p>
        </div>

        <div className="mt-3 space-y-2 border-y border-outline py-3 text-xs text-on-surface-muted">
          <div className="flex items-start gap-2">
            <CalendarDays className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{order.date}</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{order.location}</span>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <Badge className="rounded-full px-2.5 py-1">{order.deliveryMethod}</Badge>
          <Badge className="rounded-full px-2.5 py-1">{order.paymentMethod}</Badge>
        </div>

        {order.tracking && (
          <div className="mt-3 rounded-2xl bg-surface-high p-3">
            <div className="flex items-center gap-2 text-xs font-medium text-on-surface">
              <Truck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              <span>{order.tracking.carrier}</span>
              <span className="ml-auto text-[11px] font-normal text-on-surface-muted">
                Pelacakan
              </span>
            </div>
            <p className="mt-2 text-xs font-semibold text-on-surface">
              {order.tracking.trackingNumber}
            </p>
            <p className="mt-1 text-xs text-on-surface-muted">{order.tracking.lastUpdate}</p>
            <p className="mt-1 text-[11px] text-on-surface-muted">
              Estimasi tiba: {order.tracking.estimatedDelivery}
            </p>
          </div>
        )}

        <div className="mt-3 flex items-center justify-between gap-3">
          <span className="text-xs text-on-surface-muted">Total pesanan</span>
          <strong className="text-sm font-semibold text-on-surface">
            {formatCurrency.format(order.amount)}
          </strong>
        </div>

        {actions.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {actions.map(({ action, label, variant, icon: Icon }) => (
              <Button
                key={action}
                type="button"
                size="sm"
                variant={variant}
                className="flex-1"
                onClick={() => onAction(order.id, action)}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {label}
              </Button>
            ))}
          </div>
        )}
      </article>
    </Card>
  );
}
