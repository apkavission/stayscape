
"use client";

import { useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";
import Button from "@/components/common/Button";

interface ConfirmModalProps {
    open: boolean;
    title: string;
    description: string;
    confirmText?: string;
    cancelText?: string;
    variant?: "danger" | "primary";
    loading?: boolean;
    onConfirm: () => void;
    onClose: () => void;
}

export default function ConfirmModal({
    open,
    title,
    description,
    confirmText = "Confirm",
    cancelText = "Cancel",
    variant = "primary",
    loading = false,
    onConfirm,
    onClose,
}: ConfirmModalProps) {
    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape" && !loading) {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [open, loading, onClose]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget && !loading) {
                    onClose();
                }
            }}
        >
            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="confirm-modal-title"
                aria-describedby="confirm-modal-description"
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            >
                <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                        <div
                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${variant === "danger"
                                    ? "bg-red-50 text-red-600"
                                    : "bg-[#f2f0e9] text-[#27382f]"
                                }`}
                        >
                            <AlertTriangle size={21} />
                        </div>

                        <div>
                            <h2
                                id="confirm-modal-title"
                                className="text-lg font-semibold text-[#27382f]"
                            >
                                {title}
                            </h2>

                            <p
                                id="confirm-modal-description"
                                className="mt-2 text-sm leading-6 text-[#77796f]"
                            >
                                {description}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        aria-label="Close modal"
                        className="rounded-lg p-1 text-[#77796f] transition hover:bg-[#f2f0e9] disabled:opacity-50"
                    >
                        <X size={19} />
                    </button>
                </div>

                <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <Button
                        type="button"
                        variant="outline"
                        disabled={loading}
                        onClick={onClose}
                    >
                        {cancelText}
                    </Button>

                    <Button
                        type="button"
                        variant={variant === "danger" ? "danger" : "primary"}
                        loading={loading}
                        disabled={loading}
                        onClick={onConfirm}
                    >
                        {confirmText}
                    </Button>
                </div>
            </div>
        </div>
    );
}
