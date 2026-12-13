"use client";

import Link from "next/link";
import { useRef } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";
import { Badge, Card } from "../1_atoms";
import { EmptyState, OrderCard } from "../2_molecules";

export interface OrderItem {
  id: string;
  title: string;
  orderTime: string;
  username: string;
  metaLabel: string;
  status: string;
  statusVariant?: "tonal" | "blue" | "success" | "warning" | "danger";
  isPinned?: boolean;
}

export function ImportantOrders({
  orders,
  query = "",
}: {
  orders: OrderItem[];
  query?: string;
}) {
  const orderListRef = useRef<HTMLDivElement>(null);

  const scrollOrders = (axis: "horizontal" | "vertical", direction: -1 | 1) => {
    const orderList = orderListRef.current;
    if (!orderList) return;

    const distance =
      axis === "horizontal"
        ? orderList.clientWidth * 0.85
        : orderList.clientHeight / 3;

    orderList.scrollBy({
      left: axis === "horizontal" ? direction * distance : 0,
      top: axis === "vertical" ? direction * distance : 0,
      behavior: "smooth",
    });
  };

  return (
    <Card variant="outlined" className="p-5 lg:p-6">
      <div>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-on-surface">Pesanan penting</h2>
          </div>
          <div className="flex items-center gap-2">
            {orders.length > 0 && (
              <>
                <div className="flex items-center gap-1 lg:hidden">
                  <button
                    type="button"
                    aria-label="Geser pesanan ke kiri"
                    onClick={() => scrollOrders("horizontal", -1)}
                    className="grid h-8 w-8 place-items-center rounded-full text-on-surface-muted transition hover:bg-surface-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Geser pesanan ke kanan"
                    onClick={() => scrollOrders("horizontal", 1)}
                    className="grid h-8 w-8 place-items-center rounded-full text-on-surface-muted transition hover:bg-surface-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <div className="hidden items-center gap-1 lg:flex">
                  <button
                    type="button"
                    aria-label="Geser pesanan ke atas"
                    onClick={() => scrollOrders("vertical", -1)}
                    className="grid h-8 w-8 place-items-center rounded-full text-on-surface-muted transition hover:bg-surface-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Geser pesanan ke bawah"
                    onClick={() => scrollOrders("vertical", 1)}
                    className="grid h-8 w-8 place-items-center rounded-full text-on-surface-muted transition hover:bg-surface-high hover:text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}
            <Badge variant="tonal">{orders.length}</Badge>
          </div>
        </div>

        {orders.length === 0 ? (
          <EmptyState
            title={query.trim() ? "Pesanan tidak ditemukan" : "Belum ada pesanan penting"}
            description={
              query.trim()
                ? "Coba kata kunci lain untuk mencari pesanan."
                : "Pesanan yang kamu pin atau mendekati tenggat akan muncul di sini."
            }
          />
        ) : (
          <div
            ref={orderListRef}
            role="region"
            aria-label="Daftar pesanan penting"
            tabIndex={0}
            className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-smooth pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:max-h-[26.5rem] lg:flex-col lg:snap-y lg:overflow-x-hidden lg:overflow-y-auto lg:overscroll-y-contain lg:pb-0"
          >
            {orders.map((order) => (
              <div key={order.id} className="w-[min(88%,20rem)] shrink-0 snap-start lg:w-full">
                <OrderCard {...order} />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-4 flex justify-center">
        <Link
          className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-sm font-medium text-primary transition hover:bg-primary/8"
          href="/orders"
        >
          Lihat semua pesanan <ChevronRight className="h-4 w-4" />
        </Link>
      </div>
    </Card>
  );
}