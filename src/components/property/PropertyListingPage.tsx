
"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import PropertyGrid from "@/components/property/PropertyGrid";
import { propertyService } from "@/services/property.service";
import { AMENITIES } from "@/data/amenities";

interface PropertyListingPageProps {
    title: string;
    eyebrow: string;
    description: string;
    category?: string;
    initialQuery?: string;
}

export default function PropertyListingPage({
    title,
    eyebrow,
    description,
    category = "all",
    initialQuery = "",
}: PropertyListingPageProps) {
    const [search, setSearch] = useState(initialQuery);
    const [city, setCity] = useState("all");
    const [minPrice, setMinPrice] = useState(0);
    const [maxPrice, setMaxPrice] = useState(30000);
    const [minRating, setMinRating] = useState(0);
    const [sortBy, setSortBy] = useState<
        "recommended" | "price-low" | "price-high" | "rating" | "popular"
    >("recommended");
    const [amenities, setAmenities] = useState<string[]>([]);
    const [filtersOpen, setFiltersOpen] = useState(false);

    const properties = useMemo(
        () =>
            propertyService.search({
                query: search,
                category,
                city,
                minPrice,
                maxPrice,
                minRating,
                amenities,
                sortBy,
            }),
        [search, category, city, minPrice, maxPrice, minRating, amenities, sortBy]
    );

    const cities = propertyService.getCities();

    const toggleAmenity = (id: string) => {
        setAmenities((current) =>
            current.includes(id)
                ? current.filter((item) => item !== id)
                : [...current, id]
        );
    };

    const resetFilters = () => {
        setSearch("");
        setCity("all");
        setMinPrice(0);
        setMaxPrice(30000);
        setMinRating(0);
        setAmenities([]);
        setSortBy("recommended");
    };

    const filters = (
        <div className="space-y-7">
            <div>
                <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-semibold text-[#27382f]">Price per night</h3>
                    <button
                        onClick={() => {
                            setMinPrice(0);
                            setMaxPrice(30000);
                        }}
                        className="text-xs text-[#bd9a68]"
                    >
                        Reset
                    </button>
                </div>

                <div className="flex items-center gap-3">
                    <input
                        type="number"
                        min="0"
                        value={minPrice}
                        onChange={(event) => setMinPrice(Math.max(0, Number(event.target.value)))}
                        className="w-1/2 rounded-lg border border-[#e6e1d8] p-2 text-sm"
                        aria-label="Minimum price"
                    />
                    <input
                        type="number"
                        min={minPrice}
                        value={maxPrice}
                        onChange={(event) => setMaxPrice(Math.max(minPrice, Number(event.target.value)))}
                        className="w-1/2 rounded-lg border border-[#e6e1d8] p-2 text-sm"
                        aria-label="Maximum price"
                    />
                </div>
            </div>

            <div>
                <h3 className="mb-3 font-semibold text-[#27382f]">Destination</h3>
                <select
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                    className="w-full rounded-lg border border-[#e6e1d8] bg-white p-3 text-sm"
                >
                    <option value="all">All destinations</option>
                    {cities.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <h3 className="mb-3 font-semibold text-[#27382f]">Guest rating</h3>
                {[0, 3, 4, 4.5].map((rating) => (
                    <label
                        key={rating}
                        className="mb-2 flex cursor-pointer items-center gap-2 text-sm text-[#55594f]"
                    >
                        <input
                            type="radio"
                            name="rating"
                            checked={minRating === rating}
                            onChange={() => setMinRating(rating)}
                            className="accent-[#27382f]"
                        />
                        {rating === 0 ? "Any rating" : `${rating}+ rating`}
                    </label>
                ))}
            </div>

            <div>
                <h3 className="mb-3 font-semibold text-[#27382f]">Amenities</h3>
                <div className="max-h-64 space-y-3 overflow-y-auto">
                    {AMENITIES.map((amenity) => (
                        <label
                            key={amenity.id}
                            className="flex cursor-pointer items-center gap-2 text-sm text-[#55594f]"
                        >
                            <input
                                type="checkbox"
                                checked={amenities.includes(amenity.id)}
                                onChange={() => toggleAmenity(amenity.id)}
                                className="accent-[#27382f]"
                            />
                            {amenity.name}
                        </label>
                    ))}
                </div>
            </div>

            <button
                onClick={resetFilters}
                className="w-full rounded-xl border border-[#27382f] px-4 py-3 text-sm font-semibold text-[#27382f] transition hover:bg-[#27382f] hover:text-white"
            >
                Clear all filters
            </button>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#faf9f6]">
            <section className="bg-[#f2f0e9] py-14 md:py-20">
                <Container>
                    <SectionHeading
                        eyebrow={eyebrow}
                        title={title}
                        description={description}
                    />

                    <div className="mt-8 max-w-2xl">
                        <input
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search by property, city or location..."
                            className="w-full rounded-xl border border-[#e6e1d8] bg-white px-5 py-4 text-sm outline-none focus:border-[#bd9a68]"
                        />
                    </div>
                </Container>
            </section>

            <Container className="py-12">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <p className="text-sm text-[#77796f]">
                        <strong className="text-[#27382f]">{properties.length}</strong>{" "}
                        stays found
                    </p>

                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            onClick={() => setFiltersOpen(true)}
                            className="flex items-center gap-2 rounded-lg border border-[#e6e1d8] px-4 py-2.5 text-sm lg:hidden"
                        >
                            <SlidersHorizontal size={16} />
                            Filters
                        </button>

                        <label className="flex items-center gap-2 text-sm text-[#77796f]">
                            Sort by
                            <span className="relative">
                                <select
                                    value={sortBy}
                                    onChange={(event) =>
                                        setSortBy(event.target.value as typeof sortBy)
                                    }
                                    className="appearance-none rounded-lg border border-[#e6e1d8] bg-white py-2.5 pl-3 pr-9 text-sm text-[#27382f]"
                                >
                                    <option value="recommended">Recommended</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                    <option value="rating">Top Rated</option>
                                    <option value="popular">Most Reviewed</option>
                                </select>
                                <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                            </span>
                        </label>
                    </div>
                </div>

                <div className="grid gap-8 lg:grid-cols-[250px_1fr]">
                    <aside className="hidden rounded-2xl border border-[#eae6df] bg-white p-5 lg:block">
                        <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold text-[#27382f]">
                            <SlidersHorizontal size={18} />
                            Filters
                        </h2>
                        {filters}
                    </aside>

                    <div>
                        <PropertyGrid properties={properties} />
                    </div>
                </div>
            </Container>

            {filtersOpen && (
                <div className="fixed inset-0 z-[70] lg:hidden">
                    <button
                        aria-label="Close filters"
                        onClick={() => setFiltersOpen(false)}
                        className="absolute inset-0 bg-black/40"
                    />
                    <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white p-6">
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-semibold text-[#27382f]">Filters</h2>
                            <button
                                onClick={() => setFiltersOpen(false)}
                                aria-label="Close filters"
                            >
                                <X size={22} />
                            </button>
                        </div>
                        {filters}
                        <button
                            onClick={() => setFiltersOpen(false)}
                            className="btn-primary mt-6 w-full"
                        >
                            Show {properties.length} stays
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
