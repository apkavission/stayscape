
"use client";

import { useEffect } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";
import Button from "@/components/common/Button";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Application error:", error);
    }, [error]);

    return (
        <main className="flex min-h-screen items-center justify-center p-6">
            <div className="max-w-md text-center">
                <AlertCircle size={48} className="mx-auto text-[#c94c4c]" />

                <h1 className="heading-font mt-6 text-3xl text-[#27382f]">
                    Something went wrong
                </h1>

                <p className="mt-3 text-sm leading-6 text-[#777b73]">
                    We encountered an unexpected issue. Please try again.
                </p>

                <div className="mt-6">
                    <Button onClick={reset}>
                        <RefreshCw size={16} />
                        Try Again
                    </Button>
                </div>
            </div>
        </main>
    );
}
