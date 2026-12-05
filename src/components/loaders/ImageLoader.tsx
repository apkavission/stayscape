
import { ImageIcon } from "lucide-react";

export default function ImageLoader({
    className = "",
}: {
    className?: string;
}) {
    return (
        <div
            className={`flex items-center justify-center bg-[#eeeae2] ${className}`}
            role="status"
            aria-label="Loading image"
        >
            <ImageIcon className="animate-pulse text-[#a69c8d]" size={28} />
        </div>
    );
}
