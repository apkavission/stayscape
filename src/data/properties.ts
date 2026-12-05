
import type { Property } from "@/types/property.types";

export const DEMO_PROPERTIES: Property[] = [
    {
        id: "property-001",
        slug: "the-grand-palace-jaipur",
        name: "The Grand Palace",
        category: "hotel",
        location: "Civil Lines, Jaipur",
        city: "Jaipur",
        country: "India",
        description:
            "Experience refined hospitality at The Grand Palace, a premium city hotel offering elegant rooms, exceptional dining and personalised service. Enjoy a peaceful stay with convenient access to Jaipur's most popular attractions.",
        shortDescription:
            "An elegant luxury hotel in the heart of Jaipur.",
        coverImage:
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&q=85",
        images: [
            "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&q=85",
            "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1400&q=85",
            "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1400&q=85",
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1400&q=85",
        ],
        rating: 4.8,
        reviewCount: 324,
        pricePerNight: 6500,
        amenities: [
            "wifi",
            "pool",
            "parking",
            "restaurant",
            "spa",
            "gym",
            "ac",
            "room-service",
            "breakfast",
            "security",
        ],
        roomTypes: [
            {
                id: "room-001-1",
                name: "Deluxe Room",
                description:
                    "A comfortable and stylish room with modern amenities and a relaxing city view.",
                pricePerNight: 6500,
                maxAdults: 2,
                maxChildren: 1,
                totalRooms: 12,
                images: [
                    "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000&q=85",
                ],
            },
            {
                id: "room-001-2",
                name: "Premium Suite",
                description:
                    "A spacious suite featuring a separate seating area and premium interiors.",
                pricePerNight: 10500,
                maxAdults: 3,
                maxChildren: 2,
                totalRooms: 6,
                images: [
                    "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1000&q=85",
                ],
            },
        ],
        featured: true,
        status: "active",
    },
    {
        id: "property-002",
        slug: "azure-coast-resort-goa",
        name: "Azure Coast Resort",
        category: "resort",
        location: "Candolim, North Goa",
        city: "Goa",
        country: "India",
        description:
            "Discover a refreshing coastal escape at Azure Coast Resort. Surrounded by tropical greenery and beautiful beach landscapes, the resort combines relaxing accommodation, inviting outdoor spaces and thoughtful guest experiences.",
        shortDescription:
            "A tropical beachside resort for a relaxing getaway.",
        coverImage:
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1400&q=85",
        images: [
            "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1400&q=85",
            "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=1400&q=85",
            "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1400&q=85",
            "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1400&q=85",
        ],
        rating: 4.7,
        reviewCount: 218,
        pricePerNight: 8900,
        amenities: [
            "wifi",
            "pool",
            "parking",
            "restaurant",
            "spa",
            "ac",
            "room-service",
            "breakfast",
            "beach-access",
            "airport-transfer",
            "garden",
        ],
        roomTypes: [
            {
                id: "room-002-1",
                name: "Garden View Room",
                description:
                    "A peaceful room overlooking lush tropical gardens.",
                pricePerNight: 8900,
                maxAdults: 2,
                maxChildren: 1,
                totalRooms: 10,
                images: [
                    "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1000&q=85",
                ],
            },
            {
                id: "room-002-2",
                name: "Sea View Suite",
                description:
                    "A premium suite with beautiful coastal views and a private balcony.",
                pricePerNight: 14500,
                maxAdults: 3,
                maxChildren: 2,
                totalRooms: 5,
                images: [
                    "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1000&q=85",
                ],
            },
        ],
        featured: true,
        status: "active",
    },
    {
        id: "property-003",
        slug: "the-hillside-private-villa-manali",
        name: "The Hillside Private Villa",
        category: "villa",
        location: "Old Manali, Himachal Pradesh",
        city: "Manali",
        country: "India",
        description:
            "Enjoy a private mountain retreat at The Hillside Private Villa. With beautiful mountain surroundings, spacious interiors and a warm atmosphere, it is ideal for families and groups looking for a peaceful escape.",
        shortDescription:
            "A private mountain villa with beautiful scenic views.",
        coverImage:
            "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1400&q=85",
        images: [
            "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1400&q=85",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1400&q=85",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400&q=85",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1400&q=85",
        ],
        rating: 4.9,
        reviewCount: 156,
        pricePerNight: 12500,
        amenities: [
            "wifi",
            "parking",
            "ac",
            "balcony",
            "garden",
            "pet-friendly",
            "family-room",
            "security",
        ],
        roomTypes: [
            {
                id: "room-003-1",
                name: "Mountain View Bedroom",
                description:
                    "A cosy private bedroom with beautiful mountain views.",
                pricePerNight: 12500,
                maxAdults: 2,
                maxChildren: 1,
                totalRooms: 3,
                images: [
                    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000&q=85",
                ],
            },
            {
                id: "room-003-2",
                name: "Entire Villa",
                description:
                    "Book the entire villa for a private family or group stay.",
                pricePerNight: 22000,
                maxAdults: 8,
                maxChildren: 4,
                totalRooms: 1,
                images: [
                    "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1000&q=85",
                ],
            },
        ],
        featured: true,
        status: "active",
    },
    {
        id: "property-004",
        slug: "lakeview-holiday-home-udaipur",
        name: "Lakeview Holiday Home",
        category: "holiday-home",
        location: "Lake Pichola, Udaipur",
        city: "Udaipur",
        country: "India",
        description:
            "Make your Udaipur stay memorable at Lakeview Holiday Home. This welcoming accommodation offers comfortable spaces, charming surroundings and a convenient location for exploring the city's lakes, palaces and cultural attractions.",
        shortDescription:
            "A charming holiday home close to Lake Pichola.",
        coverImage:
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400&q=85",
        images: [
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1400&q=85",
            "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1400&q=85",
            "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400&q=85",
        ],
        rating: 4.6,
        reviewCount: 92,
        pricePerNight: 4800,
        amenities: [
            "wifi",
            "parking",
            "restaurant",
            "ac",
            "balcony",
            "breakfast",
            "family-room",
        ],
        roomTypes: [
            {
                id: "room-004-1",
                name: "Classic Room",
                description:
                    "A comfortable room with essential amenities for a pleasant stay.",
                pricePerNight: 4800,
                maxAdults: 2,
                maxChildren: 1,
                totalRooms: 5,
                images: [
                    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000&q=85",
                ],
            },
            {
                id: "room-004-2",
                name: "Lake View Family Suite",
                description:
                    "A spacious family suite with a relaxing lake-facing outlook.",
                pricePerNight: 7600,
                maxAdults: 4,
                maxChildren: 2,
                totalRooms: 3,
                images: [
                    "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000&q=85",
                ],
            },
        ],
        featured: false,
        status: "active",
    },
    {
        id: "property-005",
        slug: "forest-retreat-resort-rishikesh",
        name: "Forest Retreat Resort",
        category: "resort",
        location: "Shivpuri, Rishikesh",
        city: "Rishikesh",
        country: "India",
        description:
            "Reconnect with nature at Forest Retreat Resort. Set in a peaceful natural environment, the resort offers a refreshing stay for guests seeking relaxation, outdoor activities and a break from busy city life.",
        shortDescription:
            "A nature-inspired resort near the Ganges.",
        coverImage:
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1400&q=85",
        images: [
            "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1400&q=85",
            "https://images.unsplash.com/photo-1444201983204-c43cbd584d93?w=1400&q=85",
            "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1400&q=85",
        ],
        rating: 4.5,
        reviewCount: 184,
        pricePerNight: 7200,
        amenities: [
            "wifi",
            "pool",
            "parking",
            "restaurant",
            "spa",
            "garden",
            "breakfast",
            "security",
        ],
        roomTypes: [
            {
                id: "room-005-1",
                name: "Forest Cottage",
                description:
                    "A cosy cottage surrounded by greenery and natural beauty.",
                pricePerNight: 7200,
                maxAdults: 2,
                maxChildren: 1,
                totalRooms: 8,
                images: [
                    "https://images.unsplash.com/photo-1444201983204-c43cbd584d93?w=1000&q=85",
                ],
            },
            {
                id: "room-005-2",
                name: "Premium Nature Suite",
                description:
                    "A spacious suite with upgraded interiors and peaceful surroundings.",
                pricePerNight: 11000,
                maxAdults: 3,
                maxChildren: 2,
                totalRooms: 4,
                images: [
                    "https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1000&q=85",
                ],
            },
        ],
        featured: false,
        status: "active",
    },
    {
        id: "property-006",
        slug: "urban-comfort-hotel-new-delhi",
        name: "Urban Comfort Hotel",
        category: "hotel",
        location: "Aerocity, New Delhi",
        city: "New Delhi",
        country: "India",
        description:
            "Urban Comfort Hotel offers a convenient and comfortable stay for business and leisure travellers. Enjoy contemporary rooms, practical facilities and easy access to key transport connections.",
        shortDescription:
            "Contemporary accommodation for business and leisure.",
        coverImage:
            "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1400&q=85",
        images: [
            "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1400&q=85",
            "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=1400&q=85",
            "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=1400&q=85",
        ],
        rating: 4.4,
        reviewCount: 276,
        pricePerNight: 5500,
        amenities: [
            "wifi",
            "parking",
            "restaurant",
            "gym",
            "ac",
            "room-service",
            "airport-transfer",
            "conference",
            "security",
        ],
        roomTypes: [
            {
                id: "room-006-1",
                name: "Standard Business Room",
                description:
                    "A practical and comfortable room designed for business travellers.",
                pricePerNight: 5500,
                maxAdults: 2,
                maxChildren: 1,
                totalRooms: 15,
                images: [
                    "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=1000&q=85",
                ],
            },
            {
                id: "room-006-2",
                name: "Executive Room",
                description:
                    "An upgraded room with extra space and executive amenities.",
                pricePerNight: 8200,
                maxAdults: 2,
                maxChildren: 2,
                totalRooms: 8,
                images: [
                    "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=1000&q=85",
                ],
            },
        ],
        featured: true,
        status: "active",
    },
];
