"use client";

import { ReactNode, useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "../1_atoms";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    className?: string;
}

export function Modal({ open, onClose, title, children, className }: ModalProps) {
    // Tutup modal saat tekan tombol Escape
    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        if (open) document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-xs md:items-center md:p-4"
        >
            <div
                onClick={(e) => e.stopPropagation()}
                className={cn(
                    // Mobile: Laci penuh dari bawah (Bottom Sheet)
                    "w-full rounded-t-3xl bg-white px-5 pb-8 pt-3 shadow-2xl transition-all",
                    // Desktop: Modal popup di tengah layar
                    "md:max-w-md md:rounded-3xl md:p-6",
                    className
                )}
            >
                {/* Garis pegangan laci (Khusus Mobile) */}
                <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-outline-strong/30 md:hidden" />

                {/* Header */}
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-base font-semibold text-on-surface md:text-lg">
                        {title}
                    </h2>
                    <Button
                        variant="text"
                        size="icon"
                        onClick={onClose}
                        aria-label="Tutup"
                        className="text-on-surface-muted hover:bg-surface"
                    >
                        <X className="h-5 w-5" />
                    </Button>
                </div>

                {children}
            </div>
        </div>
    );
}