
"use client";

import { useEffect } from "react";
import { AlertTriangle, LoaderCircle, X } from "lucide-react";

interface ConfirmModalProps {
    isOpen: boolean;
    title: string;
    description: string;
    confirmText?: string;
    cancelText?: string;
    variant?: "danger" | "primary";
    loading?: boolean;
    onConfirm: () => void | Promise<void>;
    onClose: () => void;
}

export default function ConfirmModal({
    isOpen,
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
        if (!isOpen) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape" && !loading) {
                onClose();
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen, loading, onClose]);

    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[3px]"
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
                className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
            >
                <button
                    type="button"
                    onClick={onClose}
                    disabled={loading}
                    aria-label="Close modal"
                    className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-40"
                >
                    <X size={19} />
                </button>

                <div
                    className={`mb-5 flex h-12 w-12 items-center justify-center rounded-full ${variant === "danger"
                            ? "bg-red-50 text-red-600"
                            : "bg-[#eee5d8] text-[#8d7654]"
                        }`}
                >
                    <AlertTriangle size={23} />
                </div>

                <h2
                    id="confirm-modal-title"
                    className="heading-font text-2xl text-[#27382f]"
                >
                    {title}
                </h2>

                <p
                    id="confirm-modal-description"
                    className="mt-3 text-sm leading-6 text-[#777b73]"
                >
                    {description}
                </p>

                <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="min-h-11 rounded-xl border border-[#e9e6df] px-5 text-sm font-medium text-[#27382f] hover:bg-gray-50"
                    >
                        {cancelText}
                    </button>

                    <button
                        type="button"
                        onClick={() => void onConfirm()}
                        disabled={loading}
                        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 text-sm font-medium text-white disabled:opacity-50 ${variant === "danger"
                                ? "bg-[#c94c4c] hover:bg-[#a83e3e]"
                                : "bg-[#27382f] hover:bg-[#1e2c24]"
                            }`}
                    >
                        {loading && (
                            <LoaderCircle size={16} className="animate-spin" />
                        )}
                        {loading ? "Please wait..." : confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
