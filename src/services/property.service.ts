
"use client";

import type { Property } from "@/types/property.types";
import { DEMO_PROPERTIES } from "@/data/properties";

const PROPERTY_KEY = "hospitality_demo_properties";

export interface PropertyFilters {
    query?: string;
    category?: string;
    city?: string;
    minPrice?: number;
    maxPrice?: number;
    minRating?: number;
    amenities?: string[];
    sortBy?: "recommended" | "price-low" | "price-high" | "rating" | "popular";
}

const getStoredProperties = (): Property[] => {
    if (typeof window === "undefined") return DEMO_PROPERTIES;

    try {
        const stored = localStorage.getItem(PROPERTY_KEY);
        return stored ? JSON.parse(stored) as Property[] : DEMO_PROPERTIES;
    } catch {
        return DEMO_PROPERTIES;
    }
};

const saveStoredProperties = (items: Property[]) => {
    localStorage.setItem(PROPERTY_KEY, JSON.stringify(items));
};

const searchableText = (property: Property) =>
    [
        property.name,
        property.city,
        property.country,
        property.location,
        property.category,
        property.shortDescription,
    ].join(" ").toLowerCase();

export const propertyService = {
    getAll(): Property[] {
        return getStoredProperties().filter(
            (property) => property.status === "active"
        );
    },

    getAllForAdmin(): Property[] {
        return getStoredProperties();
    },

    getFeatured(): Property[] {
        return this.getAll().filter((property) => property.featured);
    },

    getById(id: string): Property | undefined {
        return this.getAll().find((property) => property.id === id);
    },

    getBySlug(slug: string): Property | undefined {
        return this.getAll().find((property) => property.slug === slug);
    },

    getByCategory(category: string): Property[] {
        if (!category || category === "all") return this.getAll();

        return this.getAll().filter(
            (property) => property.category === category
        );
    },

    getByCity(city: string): Property[] {
        if (!city || city === "all") return this.getAll();

        return this.getAll().filter(
            (property) => property.city.toLowerCase() === city.toLowerCase()
        );
    },

    search(filters: PropertyFilters = {}): Property[] {
        const {
            query = "",
            category = "all",
            city = "all",
            minPrice = 0,
            maxPrice = Number.MAX_SAFE_INTEGER,
            minRating = 0,
            amenities = [],
            sortBy = "recommended",
        } = filters;

        const normalized = query.trim().toLowerCase();

        const results = this.getAll().filter((property) => {
            return (
                (!normalized || searchableText(property).includes(normalized)) &&
                (category === "all" || property.category === category) &&
                (city === "all" || property.city.toLowerCase() === city.toLowerCase()) &&
                property.pricePerNight >= minPrice &&
                property.pricePerNight <= maxPrice &&
                property.rating >= minRating &&
                amenities.every((amenity) => property.amenities.includes(amenity))
            );
        });

        switch (sortBy) {
            case "price-low":
                return results.sort((a, b) => a.pricePerNight - b.pricePerNight);
            case "price-high":
                return results.sort((a, b) => b.pricePerNight - a.pricePerNight);
            case "rating":
                return results.sort((a, b) => b.rating - a.rating);
            case "popular":
                return results.sort((a, b) => b.reviewCount - a.reviewCount);
            default:
                return results.sort(
                    (a, b) =>
                        Number(b.featured) - Number(a.featured) ||
                        b.rating - a.rating
                );
        }
    },

    getCities(): string[] {
        return [...new Set(this.getAll().map((property) => property.city))].sort();
    },

    getCategories(): string[] {
        return [...new Set(this.getAll().map((property) => property.category))];
    },

    create(input: Omit<Property, "id">): Property {
        const all = getStoredProperties();
        const property: Property = {
            ...input,
            id: `property-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        };

        saveStoredProperties([property, ...all]);
        return property;
    },

    update(id: string, input: Partial<Property>): Property {
        const all = getStoredProperties();
        const existing = all.find((property) => property.id === id);

        if (!existing) throw new Error("Property not found.");

        const updated = { ...existing, ...input, id };
        saveStoredProperties(
            all.map((property) => property.id === id ? updated : property)
        );

        return updated;
    },

    delete(id: string): void {
        saveStoredProperties(
            getStoredProperties().filter((property) => property.id !== id)
        );
    },
};
