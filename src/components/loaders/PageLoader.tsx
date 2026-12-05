
import { LoaderCircle } from "lucide-react";

interface PageLoaderProps {
    label?: string;
    fullScreen?: boolean;
}

export default function PageLoader({
    label = "Please wait...",
    fullScreen = false,
}: PageLoaderProps) {
    return (
        <div
            role="status"
            aria-live="polite"
            className={`flex flex-col items-center justify-center gap-4 ${fullScreen ? "min-h-screen" : "min-h-[300px] w-full"
                }`}
        >
            <LoaderCircle
                size={38}
                strokeWidth={1.5}
                className="animate-spin text-[#bd9a68]"
            />

            <p className="text-sm text-[#777b73]">{label}</p>

            <span className="sr-only">Loading</span>
        </div>
    );
}
