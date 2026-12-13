import { Badge, Card } from "@/components/1_atoms";
import { OrderBoardCard } from "@/components/2_molecules/OrderBoardCard";
import type { BoardOrder, OrderAction, OrderStatus, OrderView } from "@/lib/order-types";
import { cn } from "@/lib/utils";

const ORDER_COLUMNS: {
  id: string;
  title: string;
  description: string;
  statuses: OrderStatus[];
}[] = [
  {
    id: "waiting",
    title: "Perlu dikonfirmasi",
    description: "Menunggu respons",
    statuses: ["unconfirmed"],
  },
  {
    id: "ongoing",
    title: "Sedang berjalan",
    description: "Pesanan yang sedang ditangani",
    statuses: ["processed", "inTransit", "delivered", "finished"],
  },
  {
    id: "history",
    title: "Riwayat pesanan",
    description: "Selesai atau dibatalkan",
    statuses: ["fulfilled", "declined"],
  },
];

export function OrdersBoard({
  orders,
  view,
  onAction,
}: {
  orders: BoardOrder[];
  view: OrderView;
  onAction: (orderId: string, action: OrderAction) => void;
}) {
  return (
    <div
      role="region"
      aria-label="Papan pesanan"
      className="grid items-start gap-4 md:grid-cols-2 xl:grid-cols-3"
    >
      {ORDER_COLUMNS.map((column, index) => {
        const columnOrders = orders.filter((order) => column.statuses.includes(order.status));

        return (
          <section
            key={column.id}
            aria-labelledby={`${column.id}-heading`}
            className={cn("min-w-0", index === 2 && "md:col-span-2 xl:col-span-1")}
          >
            <Card variant="outlined" className="bg-surface-high p-3 sm:p-4">
              <header className="mb-3 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2
                    id={`${column.id}-heading`}
                    className="text-sm font-semibold text-on-surface"
                  >
                    {column.title}
                  </h2>
                  <p className="mt-1 text-xs text-on-surface-muted">{column.description}</p>
                </div>
                <Badge variant="tonal" className="min-w-7 justify-center rounded-full px-2">
                  {columnOrders.length}
                </Badge>
              </header>

              <div className="space-y-3">
                {columnOrders.length > 0 ? (
                  columnOrders.map((order) => (
                    <OrderBoardCard
                      key={order.id}
                      order={order}
                      view={view}
                      onAction={onAction}
                    />
                  ))
                ) : (
                  <p className="rounded-2xl border border-dashed border-outline bg-white/70 px-3 py-5 text-center text-xs text-on-surface-muted">
                    Belum ada pesanan di bagian ini.
                  </p>
                )}
              </div>
            </Card>
          </section>
        );
      })}
    </div>
  );
}
