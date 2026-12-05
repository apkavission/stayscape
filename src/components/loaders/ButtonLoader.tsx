
import { LoaderCircle } from "lucide-react";

interface ButtonLoaderProps {
    label?: string;
}

export default function ButtonLoader({
    label = "Processing...",
}: ButtonLoaderProps) {
    return (
        <span className="inline-flex items-center justify-center gap-2">
            <LoaderCircle size={17} className="animate-spin" />
            <span>{label}</span>
        </span>
    );
}
