"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, ShoppingBag, Newspaper, QrCode, CalendarPlus } from "lucide-react";
import { Modal } from "@/components/2_molecules";
import { Button } from "../1_atoms";

const CREATE_ACTIONS = [
    {
        title: "Create an Order",
        description: "Catat order acara, tenggat, dan status pembayaran",
        icon: ShoppingBag,
        href: "/orders/new",
    },
    {
        title: "Create a Post",
        description: "Bagikan update, portofolio, atau promo layanan",
        icon: Newspaper,
        href: "/posts/new",
    },
    {
        title: "Generate QR Code",
        description: "Buat QR untuk undangan digital atau verifikasi tiket",
        icon: QrCode,
        href: "/tools?tool=qr",
    },
    {
        title: "Jadwalkan Pengingat",
        description: "Atur pengingat tenggat acara atau meeting klien",
        icon: CalendarPlus,
        href: "/tools?tool=reminder",
    },
];

export function CreateFab({
    label,
}: { label: "Create" | "Post" | "Order" }
) {
    const [open, setOpen] = useState(false);
    const router = useRouter();
    const handleSelect = (href: string) => {
        setOpen(false);
        router.push(href);
    };
    const label_n = label.trim().toLowerCase();

    const handleFabClick = () => {
        if (label_n === "post") {
            router.push("/post/new");
            return;
        }

        if (label_n === "order") {
            router.push("/orders/new");
            return;
        }

        setOpen(true);
    }

    return (
        <>
            <Button
                variant="tonal"
                onClick={handleFabClick}
                aria-label={label}
                className="fixed bottom-20 right-4 z-40 h-14 w-14 rounded-2xl p-0 shadow-lg active:scale-95 lg:bottom-6 lg:left-1/2 lg:right-auto lg:w-auto lg:-translate-x-1/2 lg:rounded-full lg:px-6"
            >
                <Plus className="h-6 w-6" />
                <span className="hidden text-sm font-semibold lg:inline">{label}</span>
            </Button>

            {label.trim().toLowerCase() === "create" && (
                <Modal open={open} onClose={() => setOpen(false)} title="Buat Baru">
                <div className="space-y-2">
                    {CREATE_ACTIONS.map(({ title, description, icon: Icon, href }) => (
                        <button
                            key={title}
                            type="button"
                            onClick={() => handleSelect(href)}
                            className="flex w-full items-center gap-4 rounded-2xl p-3 text-left transition hover:bg-surface"
                        >
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-tonal text-on-tonal">
                                <Icon className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-on-surface">{title}</p>
                                <p className="text-xs text-on-surface-muted">{description}</p>
                            </div>
                        </button>
                    ))}
                </div>
            </Modal>
        )}
        </>
    );
}