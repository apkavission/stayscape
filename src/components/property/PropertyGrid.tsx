
import type { Property } from "@/types/property.types";
import PropertyCard from "@/components/property/PropertyCard";
import { PropertyCardSkeleton } from "@/components/loaders/Skeleton";
import EmptyState from "@/components/common/EmptyState";
import { Search } from "lucide-react";

interface PropertyGridProps {
    properties: Property[];
    loading?: boolean;
    skeletonCount?: number;
}

export default function PropertyGrid({
    properties,
    loading = false,
    skeletonCount = 6,
}: PropertyGridProps) {
    if (loading) {
        return (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {Array.from({ length: skeletonCount }).map((_, index) => (
                    <PropertyCardSkeleton key={index} />
                ))}
            </div>
        );
    }

    if (properties.length === 0) {
        return (
            <EmptyState
                icon={<Search size={28} />}
                title="No stays found"
                description="Try changing your filters or searching for another destination."
            />
        );
    }

    return (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
            ))}
        </div>
    );
}
