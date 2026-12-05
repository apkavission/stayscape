
export interface PropertyReview {
    id: string;
    propertyId: string;
    userName: string;
    userAvatar?: string;
    rating: number;
    title: string;
    comment: string;
    date: string;
    verified: boolean;
}

export const DEMO_REVIEWS: PropertyReview[] = [
    {
        id: "review-001",
        propertyId: "property-001",
        userName: "Aarav Sharma",
        rating: 5,
        title: "Wonderful hospitality",
        comment:
            "The property was beautiful, the room was comfortable and the staff were very helpful. Overall, a lovely experience.",
        date: "2026-10-12",
        verified: true,
    },
    {
        id: "review-002",
        propertyId: "property-001",
        userName: "Meera Kapoor",
        rating: 4,
        title: "Comfortable stay",
        comment:
            "Great location and clean rooms. Breakfast was good and check-in was smooth.",
        date: "2026-09-28",
        verified: true,
    },
    {
        id: "review-003",
        propertyId: "property-002",
        userName: "Rohan Verma",
        rating: 5,
        title: "Perfect beach holiday",
        comment:
            "Loved the atmosphere and the resort facilities. A great place to relax with family.",
        date: "2026-11-05",
        verified: true,
    },
    {
        id: "review-004",
        propertyId: "property-003",
        userName: "Ananya Singh",
        rating: 5,
        title: "Beautiful mountain escape",
        comment:
            "The villa was spacious and peaceful. The views were amazing and the stay felt very private.",
        date: "2026-10-19",
        verified: true,
    },
    {
        id: "review-005",
        propertyId: "property-004",
        userName: "Kabir Mehta",
        rating: 4,
        title: "Good value for money",
        comment:
            "A nice place to stay while exploring Udaipur. The property was comfortable and conveniently located.",
        date: "2026-08-16",
        verified: true,
    },
];
