
export type PropertyCategory =
    | "hotel"
    | "resort"
    | "villa"
    | "holiday-home";

export interface Amenity {
    id: string;
    name: string;
    icon: string;
}

export interface RoomType {
    id: string;
    name: string;
    description: string;
    pricePerNight: number;
    maxAdults: number;
    maxChildren: number;
    totalRooms: number;
    images: string[];
}

export interface Property {
    id: string;
    slug: string;
    name: string;
    category: PropertyCategory;
    location: string;
    city: string;
    country: string;
    description: string;
    shortDescription: string;
    coverImage: string;
    images: string[];
    rating: number;
    reviewCount: number;
    pricePerNight: number;
    amenities: Amenity[];
    roomTypes: RoomType[];
    featured: boolean;
    status: "active" | "inactive";
}
