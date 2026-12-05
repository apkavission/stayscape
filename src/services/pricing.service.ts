
import { differenceInCalendarDays, parseISO } from "date-fns";

export interface PricingInput {
    pricePerNight: number;
    checkIn: string;
    checkOut: string;
    rooms: number;
    discount?: number;
    taxRate?: number;
}

export interface PricingResult {
    nights: number;
    pricePerNight: number;
    rooms: number;
    subtotal: number;
    discount: number;
    taxableAmount: number;
    taxes: number;
    totalAmount: number;
}

export const pricingService = {
    calculate(input: PricingInput): PricingResult {
        const {
            pricePerNight,
            checkIn,
            checkOut,
            rooms,
            discount = 0,
            taxRate = 12,
        } = input;

        const start = parseISO(checkIn);
        const end = parseISO(checkOut);

        const nights = differenceInCalendarDays(end, start);

        if (!Number.isFinite(nights) || nights <= 0) {
            throw new Error("Check-out date must be after check-in date.");
        }

        if (pricePerNight < 0 || rooms < 1) {
            throw new Error("Invalid room price or room quantity.");
        }

        const subtotal = pricePerNight * nights * rooms;
        const safeDiscount = Math.min(
            Math.max(discount, 0),
            subtotal
        );

        const taxableAmount = subtotal - safeDiscount;
        const taxes = Math.round((taxableAmount * taxRate) / 100);
        const totalAmount = taxableAmount + taxes;

        return {
            nights,
            pricePerNight,
            rooms,
            subtotal,
            discount: safeDiscount,
            taxableAmount,
            taxes,
            totalAmount,
        };
    },
};
