
export interface Offer {
    id: string;
    code: string;
    title: string;
    description: string;
    discountType: "percentage" | "fixed";
    discountValue: number;
    minimumBookingAmount: number;
    maximumDiscount?: number;
    validFrom: string;
    validUntil: string;
    active: boolean;
    category: string;
}

export const DEMO_OFFERS: Offer[] = [
    {
        id: "offer-001",
        code: "WELCOME10",
        title: "Welcome Offer",
        description: "Get 10% off on your first eligible booking.",
        discountType: "percentage",
        discountValue: 10,
        minimumBookingAmount: 3000,
        maximumDiscount: 2500,
        validFrom: "2026-01-01",
        validUntil: "2027-12-31",
        active: true,
        category: "All Stays",
    },
    {
        id: "offer-002",
        code: "GETAWAY1500",
        title: "Weekend Getaway",
        description: "Save ₹1,500 on bookings above ₹10,000.",
        discountType: "fixed",
        discountValue: 1500,
        minimumBookingAmount: 10000,
        validFrom: "2026-01-01",
        validUntil: "2027-12-31",
        active: true,
        category: "Resorts & Villas",
    },
    {
        id: "offer-003",
        code: "STAY5",
        title: "Long Stay Savings",
        description: "Enjoy 5% off on longer stays.",
        discountType: "percentage",
        discountValue: 5,
        minimumBookingAmount: 5000,
        maximumDiscount: 3000,
        validFrom: "2026-01-01",
        validUntil: "2027-12-31",
        active: true,
        category: "All Stays",
    },
];
