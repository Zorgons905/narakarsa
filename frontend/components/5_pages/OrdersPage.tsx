"use client";

import { useMemo, useState } from "react";
import { EmptyState } from "@/components/2_molecules";
import { OrdersBoard } from "@/components/3_organisms";
import { useGlobalSearch } from "@/components/4_templates/GlobalSearchContext";
import {
  ORDER_STATUS_LABELS,
  type BoardOrder,
  type OrderAction,
  type OrderTracking,
  type OrderView,
} from "@/lib/order-types";

const CUSTOMER_ORDERS: BoardOrder[] = [
  {
    id: "ORD-101",
    eventName: "Pernikahan Alya & Reza",
    serviceName: "Paket undangan pernikahan",
    otherParty: "Nadia Putri",
    date: "18 Des 2026 · 10.00",
    location: "Bandung, Jawa Barat",
    amount: 2400000,
    status: "unconfirmed",
    deliveryMethod: "Pengiriman kurir",
    paymentMethod: "Lunas",
  },
  {
    id: "ORD-102",
    eventName: "Ulang Tahun Keisha",
    serviceName: "Meja dessert custom",
    otherParty: "Dimas Pratama",
    date: "20 Des 2026 · 18.30",
    location: "Dago, Bandung",
    amount: 3250000,
    status: "processed",
    deliveryMethod: "Ambil sendiri",
    paymentMethod: "Bayar di tempat",
  },
  {
    id: "ORD-103",
    eventName: "Pertunangan Nisa & Fajar",
    serviceName: "Kartu undangan personal",
    otherParty: "Nisa Rahma",
    date: "22 Des 2026 · 09.00",
    location: "Lembang, Bandung",
    amount: 1850000,
    status: "inTransit",
    deliveryMethod: "Pengiriman kurir",
    paymentMethod: "Lunas",
    tracking: {
      carrier: "JNE",
      trackingNumber: "JNE-8724-1950",
      lastUpdate: "Paket berada di pusat sortir Bandung",
      estimatedDelivery: "19 Des 2026",
    },
  },
  {
    id: "ORD-104",
    eventName: "Makan Malam Anniversary",
    serviceName: "Layanan katering privat",
    otherParty: "Dapur Rasa",
    date: "27 Des 2026 · 19.00",
    location: "Bandung, Jawa Barat",
    amount: 3800000,
    status: "finished",
    deliveryMethod: "Ambil sendiri",
    paymentMethod: "Bayar di tempat",
  },
  {
    id: "ORD-105",
    eventName: "Pesta Akhir Tahun",
    serviceName: "Musik akustik live",
    otherParty: "Nada di Hati",
    date: "30 Des 2026 · 19.00",
    location: "Bandung, Jawa Barat",
    amount: 5000000,
    status: "declined",
    deliveryMethod: "Ambil sendiri",
    paymentMethod: "Lunas",
  },
  {
    id: "ORD-106",
    eventName: "Resepsi Garden",
    serviceName: "Rangkaian bunga meja",
    otherParty: "Mawar Decor",
    date: "8 Des 2026 · 17.00",
    location: "Bandung, Jawa Barat",
    amount: 2750000,
    status: "fulfilled",
    deliveryMethod: "Pengiriman kurir",
    paymentMethod: "Lunas",
    tracking: {
      carrier: "SiCepat",
      trackingNumber: "SCP-4410-8271",
      lastUpdate: "Pesanan telah diterima",
      estimatedDelivery: "8 Des 2026",
    },
  },
];

const MY_ORDERS: BoardOrder[] = [
  {
    id: "ORD-201",
    eventName: "Pernikahan Alya & Reza",
    serviceName: "Paket fotografi pernikahan",
    otherParty: "Sore Studio",
    date: "18 Des 2026 · 10.00",
    location: "Bandung, Jawa Barat",
    amount: 8500000,
    status: "unconfirmed",
    deliveryMethod: "Ambil sendiri",
    paymentMethod: "Lunas",
  },
  {
    id: "ORD-202",
    eventName: "Ulang Tahun Keisha",
    serviceName: "Kue ulang tahun custom",
    otherParty: "Dapur Rasa",
    date: "20 Des 2026 · 18.30",
    location: "Dago, Bandung",
    amount: 1250000,
    status: "processed",
    deliveryMethod: "Pengiriman kurir",
    paymentMethod: "Bayar di tempat",
  },
  {
    id: "ORD-203",
    eventName: "Pertunangan Nisa & Fajar",
    serviceName: "Kartu undangan cetak",
    otherParty: "Narakarsa Invitation",
    date: "22 Des 2026 · 09.00",
    location: "Lembang, Bandung",
    amount: 980000,
    status: "inTransit",
    deliveryMethod: "Pengiriman kurir",
    paymentMethod: "Lunas",
    tracking: {
      carrier: "SiCepat",
      trackingNumber: "SCP-2257-6193",
      lastUpdate: "Kurir sedang menuju alamat tujuan",
      estimatedDelivery: "18 Des 2026",
    },
  },
  {
    id: "ORD-204",
    eventName: "Makan Malam Keluarga",
    serviceName: "Katering untuk acara keluarga",
    otherParty: "Dapur Rasa",
    date: "27 Des 2026 · 19.00",
    location: "Bandung, Jawa Barat",
    amount: 3800000,
    status: "delivered",
    deliveryMethod: "Pengiriman kurir",
    paymentMethod: "Lunas",
    tracking: {
      carrier: "JNE",
      trackingNumber: "JNE-7182-4401",
      lastUpdate: "Pesanan telah tiba di alamat tujuan",
      estimatedDelivery: "17 Des 2026",
    },
  },
  {
    id: "ORD-205",
    eventName: "Kumpul Komunitas",
    serviceName: "Sewa sistem suara acara",
    otherParty: "Kreasi Kita",
    date: "5 Des 2026 · 14.00",
    location: "Bandung, Jawa Barat",
    amount: 1600000,
    status: "declined",
    deliveryMethod: "Ambil sendiri",
    paymentMethod: "Lunas",
  },
  {
    id: "ORD-206",
    eventName: "Resepsi Garden",
    serviceName: "Rangkaian bunga meja",
    otherParty: "Mawar Decor",
    date: "29 Nov 2026 · 17.00",
    location: "Bandung, Jawa Barat",
    amount: 2750000,
    status: "fulfilled",
    deliveryMethod: "Pengiriman kurir",
    paymentMethod: "Lunas",
    tracking: {
      carrier: "JNE",
      trackingNumber: "JNE-9614-2830",
      lastUpdate: "Pesanan telah diterima",
      estimatedDelivery: "29 Nov 2026",
    },
  },
];

const INITIAL_ORDERS: Record<OrderView, BoardOrder[]> = {
  customerOrders: CUSTOMER_ORDERS,
  myOrders: MY_ORDERS,
};

const ACTION_NOTICES: Record<OrderAction, string> = {
  confirm: "Pesanan dikonfirmasi dan dipindahkan ke Sedang berjalan.",
  decline: "Pesanan ditolak dan dipindahkan ke Riwayat pesanan.",
  startDelivery: "Pengiriman dimulai. Informasi pelacakan contoh telah ditambahkan.",
  markDelivered: "Pesanan ditandai terkirim.",
  complete: "Penyelesaian pesanan diperbarui.",
  confirmPayment: "Pembayaran dikonfirmasi. Pesanan dipindahkan ke Riwayat pesanan.",
};

const ORDER_VIEWS: { id: OrderView; label: string }[] = [
  { id: "customerOrders", label: "Pesanan pelanggan" },
  { id: "myOrders", label: "Pesanan saya" },
];

export function OrdersPage() {
  const { query, setQuery } = useGlobalSearch();
  const [activeView, setActiveView] = useState<OrderView>("customerOrders");
  const [ordersByView, setOrdersByView] = useState(INITIAL_ORDERS);
  const [notice, setNotice] = useState("");

  const visibleOrders = useMemo(() => {
    const term = query.trim().toLocaleLowerCase("id");
    const orders = ordersByView[activeView];
    if (!term) return orders;

    return orders.filter((order) =>
      [
        order.id,
        order.eventName,
        order.serviceName,
        order.otherParty,
        order.date,
        order.location,
        order.deliveryMethod,
        order.paymentMethod,
        ORDER_STATUS_LABELS[order.status],
        order.tracking?.trackingNumber ?? "",
      ]
        .join(" ")
        .toLocaleLowerCase("id")
        .includes(term),
    );
  }, [activeView, ordersByView, query]);

  function handleOrderAction(orderId: string, action: OrderAction) {
    const currentOrder = ordersByView[activeView].find((order) => order.id === orderId);
    if (!currentOrder) return;

    setOrdersByView((current) => ({
      ...current,
      [activeView]: current[activeView].map((order) => {
        if (order.id !== orderId) return order;

        switch (action) {
          case "confirm":
            return { ...order, status: "processed" };
          case "decline":
            return { ...order, status: "declined" };
          case "startDelivery": {
            const carrier = "JNE";
            const tracking: OrderTracking = {
              carrier,
              trackingNumber: `${carrier}-${order.id.slice(-3)}-6281`,
              lastUpdate: "Paket diserahkan kepada kurir",
              estimatedDelivery: "1-2 hari kerja",
            };
            return { ...order, status: "inTransit", tracking };
          }
          case "markDelivered":
            return {
              ...order,
              status: "delivered",
              tracking: order.tracking
                ? { ...order.tracking, lastUpdate: "Pesanan telah diterima pelanggan" }
                : undefined,
            };
          case "complete":
            return {
              ...order,
              status: order.paymentMethod === "Bayar di tempat" ? "finished" : "fulfilled",
            };
          case "confirmPayment":
            return { ...order, status: "fulfilled" };
        }
      }),
    }));
    setNotice(ACTION_NOTICES[action]);
  }

  return (
    <div className="py-6 sm:py-8">
      <h1 className="sr-only">Pesanan</h1>

      <div className="mb-4 border-b border-outline">
        <div className="flex gap-2" role="tablist" aria-label="Jenis pesanan">
          {ORDER_VIEWS.map(({ id, label }) => (
            <button
              key={id}
              id={`${id}-tab`}
              type="button"
              role="tab"
              aria-selected={activeView === id}
              aria-controls="orders-panel"
              onClick={() => {
                setActiveView(id);
                setNotice("");
              }}
              className={`relative -mb-px border-b-2 px-4 py-2.5 text-sm font-medium transition ${
                activeView === id
                  ? "border-primary text-primary"
                  : "border-transparent text-on-surface-muted hover:text-on-surface"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {notice && (
        <p
          role="status"
          className="mb-4 rounded-2xl border border-success/20 bg-success-container px-4 py-3 text-sm text-on-surface"
        >
          {notice}
        </p>
      )}

      <div
        id="orders-panel"
        role="tabpanel"
        aria-labelledby={`${activeView}-tab`}
        className="space-y-4"
      >
        {visibleOrders.length > 0 ? (
          <OrdersBoard orders={visibleOrders} view={activeView} onAction={handleOrderAction} />
        ) : (
          <EmptyState
            title="Pesanan tidak ditemukan"
            description="Coba kata kunci lain untuk mencari pesanan."
            actionLabel="Hapus pencarian"
            onAction={() => setQuery("")}
          />
        )}

        <p className="text-xs text-on-surface-muted">
          Perubahan status dan pelacakan pada halaman ini merupakan simulasi.
        </p>
      </div>
    </div>
  );
}
