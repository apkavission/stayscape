
import type { Amenity } from "@/types/property.types";

export const AMENITIES: Amenity[] = [
    { id: "wifi", name: "Free Wi-Fi", icon: "wifi" },
    { id: "pool", name: "Swimming Pool", icon: "waves" },
    { id: "parking", name: "Free Parking", icon: "car" },
    { id: "restaurant", name: "Restaurant", icon: "utensils" },
    { id: "spa", name: "Spa & Wellness", icon: "sparkles" },
    { id: "gym", name: "Fitness Centre", icon: "dumbbell" },
    { id: "ac", name: "Air Conditioning", icon: "snowflake" },
    { id: "room-service", name: "Room Service", icon: "bell" },
    { id: "breakfast", name: "Breakfast Included", icon: "coffee" },
    { id: "pet-friendly", name: "Pet Friendly", icon: "paw-print" },
    { id: "beach-access", name: "Beach Access", icon: "umbrella" },
    { id: "airport-transfer", name: "Airport Transfer", icon: "plane" },
    { id: "balcony", name: "Private Balcony", icon: "door-open" },
    { id: "garden", name: "Garden", icon: "trees" },
    { id: "conference", name: "Meeting Facilities", icon: "presentation" },
    { id: "security", name: "24/7 Security", icon: "shield-check" },
    { id: "restaurant-bar", name: "Bar", icon: "wine" },
    { id: "family-room", name: "Family Rooms", icon: "users" },
];

export const getAmenityById = (id: string) =>
    AMENITIES.find((amenity) => amenity.id === id);

export const getAmenityNames = (ids: string[]) =>
    ids
        .map((id) => getAmenityById(id)?.name)
        .filter((name): name is string => Boolean(name));
