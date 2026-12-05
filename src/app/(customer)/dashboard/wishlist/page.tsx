
"use client";

import { useEffect, useState } from "react";
import PropertyGrid from "@/components/property/PropertyGrid";
import { propertyService } from "@/services/property.service";
import { wishlistService } from "@/services/wishlist.service";
import type { Property } from "@/types/property.types";

export default function DashboardWishlistPage() {
    const [properties, setProperties] = useState<Property[]>([]);

    useEffect(() => {
        const ids = wishlistService.getAll();
        setProperties(propertyService.getAll().filter((item) => ids.includes(item.id)));
    }, []);

    return (
        <div>
            <h2 className="heading-font text-2xl font-semibold text-[#27382f]">
                My wishlist
            </h2>
            <p className="mt-2 text-sm text-[#77796f]">
                Properties you have saved for later.
            </p>
            <div className="mt-7">
                <PropertyGrid properties={properties} />
            </div>
        </div>
    );
}
