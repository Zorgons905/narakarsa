import {
  CalendarPlus,
  Newspaper,
  QrCode,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

export interface ToolDefinition {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  iconStyle: string;
  quickHref: string;
  destination?: string;
  actionLabel?: string;
  available: boolean;
}

export const TOOLS: ToolDefinition[] = [
  {
    id: "orders",
    label: "Buat pesanan",
    description: "Lihat, konfirmasi, dan pantau pesanan layanan acaramu.",
    icon: ShoppingBag,
    iconStyle: "bg-[#e8f0fe] text-[#185abc]",
    quickHref: "/orders",
    destination: "/orders",
    actionLabel: "Kelola pesanan",
    available: true,
  },
  {
    id: "posts",
    label: "Buat postingan",
    description: "Bagikan inspirasi, portofolio, dan promo layanan.",
    icon: Newspaper,
    iconStyle: "bg-[#e6f4ea] text-[#137333]",
    quickHref: "/posts",
    destination: "/posts",
    actionLabel: "Lihat postingan",
    available: true,
  },
  {
    id: "qr",
    label: "Pembuat QR",
    description: "Siapkan QR untuk undangan digital atau informasi acara.",
    icon: QrCode,
    iconStyle: "bg-[#f3e8fd] text-[#7627bb]",
    quickHref: "/tools?tool=qr",
    available: false,
  },
  {
    id: "reminder",
    label: "Pengingat acara",
    description: "Atur pengingat tenggat dan jadwal persiapan acara.",
    icon: CalendarPlus,
    iconStyle: "bg-[#fef7e0] text-[#8a5a00]",
    quickHref: "/tools?tool=reminder",
    available: false,
  },
];

export const DEFAULT_PINNED_TOOL_IDS = TOOLS.map(({ id }) => id);
