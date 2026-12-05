
"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import PropertyListingPage from "@/components/property/PropertyListingPage";
import PageLoader from "@/components/loaders/PageLoader";

function SearchResults() {
    const params = useSearchParams();
    const destination = params.get("destination") ?? "";

    return (
        <PropertyListingPage
            eyebrow="Your search results"
            title={destination ? `Stays in ${destination}` : "Search stays"}
            description="Explore properties matching your destination and preferences."
            initialQuery={destination}
        />
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={<PageLoader />}>
            <SearchResults />
        </Suspense>
    );
}
