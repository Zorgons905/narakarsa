export type OrderStatus =
  | "unconfirmed"
  | "processed"
  | "inTransit"
  | "delivered"
  | "finished"
  | "fulfilled"
  | "declined";

export type OrderView = "customerOrders" | "myOrders";

export type OrderAction =
  | "confirm"
  | "decline"
  | "startDelivery"
  | "markDelivered"
  | "complete"
  | "confirmPayment";

export interface OrderTracking {
  carrier: string;
  trackingNumber: string;
  lastUpdate: string;
  estimatedDelivery: string;
}

export interface BoardOrder {
  id: string;
  eventName: string;
  serviceName: string;
  otherParty: string;
  date: string;
  location: string;
  amount: number;
  status: OrderStatus;
  deliveryMethod: "Pengiriman kurir" | "Ambil sendiri";
  paymentMethod: "Lunas" | "Bayar di tempat";
  tracking?: OrderTracking;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  unconfirmed: "Menunggu konfirmasi",
  processed: "Diproses",
  inTransit: "Dalam pengiriman",
  delivered: "Terkirim",
  finished: "Menunggu pembayaran",
  fulfilled: "Selesai",
  declined: "Ditolak",
};
