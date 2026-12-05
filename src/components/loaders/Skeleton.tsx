
interface SkeletonProps {
    className?: string;
    rounded?: "sm" | "md" | "lg" | "full";
}

export default function Skeleton({
    className = "",
    rounded = "md",
}: SkeletonProps) {
    const radius = {
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-xl",
        full: "rounded-full",
    };

    return (
        <div
            aria-hidden="true"
            className={`animate-pulse bg-[#eae7e0] ${radius[rounded]} ${className}`}
        />
    );
}

export function PropertyCardSkeleton() {
    return (
        <div className="overflow-hidden rounded-2xl border border-[#e9e6df] bg-white">
            <Skeleton className="h-60 w-full" rounded="sm" />

            <div className="space-y-4 p-5">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-1/2" />

                <div className="flex justify-between">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-5 w-1/4" />
                </div>
            </div>
        </div>
    );
}
