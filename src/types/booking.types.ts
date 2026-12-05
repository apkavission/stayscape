
export type BookingStatus =
    | "pending"
    | "confirmed"
    | "checked_in"
    | "checked_out"
    | "completed"
    | "cancelled"
    | "rejected"
    | "no_show";

export type PaymentStatus =
    | "unpaid"
    | "pending"
    | "paid"
    | "partially_refunded"
    | "refunded"
    | "failed";

export interface Booking {
    id: string;
    bookingReference: string;
    userId: string;
    propertyId: string;
    propertyName: string;
    roomTypeId: string;
    roomName: string;
    checkIn: string;
    checkOut: string;
    nights: number;
    adults: number;
    children: number;
    rooms: number;
    guestName: string;
    guestEmail: string;
    guestPhone: string;
    subtotal: number;
    taxes: number;
    discount: number;
    totalAmount: number;
    bookingStatus: BookingStatus;
    paymentStatus: PaymentStatus;
    createdAt: string;
}
