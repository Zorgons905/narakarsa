export type ActivityKind = "notification" | "inbox";
export type ActivityTab = "main" | "starred" | "deleted";
export type ActivityFilter =
  | "all"
  | "unread"
  | "read"
  | "system"
  | "mentioned"
  | "following"
  | "newest"
  | "oldest";

export interface ActivityRecord {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
  starred: boolean;
  deleted: boolean;
  system?: boolean;
  mentioned?: boolean;
  following?: boolean;
}

export const INITIAL_NOTIFICATIONS: ActivityRecord[] = [
  {
    id: "notification-1",
    title: "Pesanan baru menunggu konfirmasi",
    detail: "Pernikahan Alya & Reza · Nadia Putri",
    time: "10 menit lalu",
    unread: true,
    starred: false,
    deleted: false,
    system: true,
  },
  {
    id: "notification-2",
    title: "Acara akan segera dimulai",
    detail: "Ulang Tahun Sarah · 20 Des 2026",
    time: "2 jam lagi",
    unread: true,
    starred: true,
    deleted: false,
    system: true,
  },
  {
    id: "notification-3",
    title: "Profil tokomu dilihat 12 orang",
    detail: "Ringkasan mingguan · Profil usahamu",
    time: "Kemarin",
    unread: true,
    starred: false,
    deleted: false,
  },
  {
    id: "notification-4",
    title: "Aruna Wedding Organizer menyebut karyamu",
    detail: "“Suka sekali dengan palet warna untuk acara intim ini.”",
    time: "Kemarin",
    unread: false,
    starred: false,
    deleted: false,
    mentioned: true,
    following: true,
  },
  {
    id: "notification-5",
    title: "Postingan baru dari Dapur Rasa Catering",
    detail: "Menu prasmanan keluarga yang akan dikenang para tamu",
    time: "2 hari lalu",
    unread: false,
    starred: false,
    deleted: false,
    following: true,
  },
];

export const INITIAL_CONVERSATIONS: ActivityRecord[] = [
  {
    id: "conversation-1",
    title: "Nadia Putri",
    detail: "Bisa ditambahkan bunga putih untuk dekorasinya?",
    time: "10.42",
    unread: true,
    starred: false,
    deleted: false,
  },
  {
    id: "conversation-2",
    title: "Dimas Pratama",
    detail: "Baik, saya tunggu detail paketnya.",
    time: "Kemarin",
    unread: true,
    starred: true,
    deleted: false,
  },
  {
    id: "conversation-3",
    title: "Nisa Rahma",
    detail: "Terima kasih. Sampai bertemu di acara!",
    time: "Senin",
    unread: false,
    starred: false,
    deleted: false,
  },
];

export const NOTIFICATION_FILTERS: { value: ActivityFilter; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "unread", label: "Belum dibaca" },
  { value: "read", label: "Sudah dibaca" },
  { value: "system", label: "Sistem" },
  { value: "mentioned", label: "Sebutan" },
  { value: "following", label: "Mengikuti" },
  { value: "newest", label: "Terbaru" },
  { value: "oldest", label: "Terlama" },
];

export const INBOX_FILTERS: { value: ActivityFilter; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "unread", label: "Belum dibaca" },
  { value: "read", label: "Sudah dibaca" },
  { value: "newest", label: "Terbaru" },
  { value: "oldest", label: "Terlama" },
];
