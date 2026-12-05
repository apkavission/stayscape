
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, MapPin, Star, ArrowUpRight } from "lucide-react";
import type { Property } from "@/types/property.types";
import { formatCurrency } from "@/lib/utils";
import { wishlistService } from "@/services/wishlist.service";
import { authService } from "@/services/auth.service";
import { toast } from "react-hot-toast";

interface PropertyCardProps {
    property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
    const [saved, setSaved] = useState(false);
    const [imageLoaded, setImageLoaded] = useState(false);

    useEffect(() => {
        if (authService.isAuthenticated()) {
            setSaved(wishlistService.isSaved(property.id));
        }
    }, [property.id]);

    const toggleWishlist = () => {
        if (!authService.isAuthenticated()) {
            toast.error("Please login to save properties.");
            return;
        }

        try {
            const result = wishlistService.toggle(property.id);
            setSaved(result.saved);
            toast.success(
                result.saved ? "Added to wishlist" : "Removed from wishlist"
            );
        } catch {
            toast.error("Unable to update wishlist.");
        }
    };

    return (
        <article className="group overflow-hidden rounded-2xl border border-[#eae6df] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
            <div className="relative aspect-[4/3] overflow-hidden bg-[#eeeae2]">
                {!imageLoaded && (
                    <div className="absolute inset-0 animate-pulse bg-[#e6e2da]" />
                )}

                <Image
                    src={property.coverImage}
                    alt={property.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover transition duration-700 group-hover:scale-105 ${imageLoaded ? "opacity-100" : "opacity-0"
                        }`}
                    onLoad={() => setImageLoaded(true)}
                />

                {property.featured && (
                    <span className="absolute left-4 top-4 rounded-full bg-[#27382f] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                        Featured
                    </span>
                )}

                <button
                    onClick={toggleWishlist}
                    aria-label="Toggle wishlist"
                    className="absolute right-4 top-4 rounded-full bg-white/95 p-2.5 text-[#27382f] shadow-sm transition hover:bg-white"
                >
                    <Heart
                        size={18}
                        className={saved ? "fill-red-500 text-red-500" : ""}
                    />
                </button>

                <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-lg bg-white/95 px-2.5 py-1.5 text-xs font-semibold text-[#27382f]">
                    <Star size={13} className="fill-[#bd9a68] text-[#bd9a68]" />
                    {property.rating.toFixed(1)}
                    <span className="font-normal text-[#777]">
                        ({property.reviewCount})
                    </span>
                </div>
            </div>

            <div className="p-5">
                <div className="mb-2 flex items-center gap-1.5 text-xs text-[#77796f]">
                    <MapPin size={13} />
                    {property.location}
                </div>

                <Link href={`/property/${property.slug}`}>
                    <h3 className="heading-font line-clamp-1 text-xl font-semibold text-[#27382f] transition hover:text-[#bd9a68]">
                        {property.name}
                    </h3>
                </Link>

                <p className="mt-2 line-clamp-2 min-h-[42px] text-sm leading-6 text-[#77796f]">
                    {property.shortDescription}
                </p>

                <div className="mt-5 flex items-end justify-between border-t border-[#eeeae3] pt-4">
                    <div>
                        <span className="text-xs text-[#77796f]">Starting from</span>
                        <p className="text-lg font-semibold text-[#27382f]">
                            {formatCurrency(property.pricePerNight)}
                            <span className="text-xs font-normal text-[#77796f]">
                                {" "} / night
                            </span>
                        </p>
                    </div>

                    <Link
                        href={`/property/${property.slug}`}
                        className="flex items-center gap-1 text-sm font-semibold text-[#27382f] transition hover:text-[#bd9a68]"
                    >
                        Explore <ArrowUpRight size={16} />
                    </Link>
                </div>
            </div>
        </article>
    );
}
