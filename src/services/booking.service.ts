
"use client";

import type { Booking } from "@/types/booking.types";
import { authService } from "@/services/auth.service";
import { propertyService } from "@/services/property.service";

const BOOKINGS_KEY = "hospitality_demo_bookings";

const readBookings = (): Booking[] => {
    if (typeof window === "undefined") return [];

    try {
        return JSON.parse(localStorage.getItem(BOOKINGS_KEY) || "[]");
    } catch {
        return [];
    }
};

const saveBookings = (bookings: Booking[]) => {
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
};

const createReference = () =>
    `STY${Date.now().toString().slice(-8)}${Math.random()
        .toString(36)
        .slice(2, 5)
        .toUpperCase()}`;

const overlaps = (
    firstStart: string,
    firstEnd: string,
    secondStart: string,
    secondEnd: string
) => firstStart < secondEnd && secondStart < firstEnd;

export const bookingService = {
    getAll(): Booking[] {
        return readBookings();
    },

    getMine(): Booking[] {
        const user = authService.getCurrentUser();
        if (!user) return [];

        return readBookings().filter((booking) => booking.userId === user.id);
    },

    getById(id: string): Booking | undefined {
        return readBookings().find((booking) => booking.id === id);
    },

    getByReference(reference: string): Booking | undefined {
        return readBookings().find(
            (booking) => booking.bookingReference === reference
        );
    },

    getUpcoming(): Booking[] {
        const today = new Date().toISOString().slice(0, 10);

        return this.getMine().filter(
            (booking) =>
                booking.checkIn >= today &&
                !["cancelled", "rejected", "completed", "checked_out"].includes(
                    booking.bookingStatus
                )
        );
    },

    getPast(): Booking[] {
        const today = new Date().toISOString().slice(0, 10);

        return this.getMine().filter(
            (booking) =>
                booking.checkOut < today ||
                ["completed", "checked_out"].includes(booking.bookingStatus)
        );
    },

    checkAvailability(input: {
        propertyId: string;
        roomTypeId: string;
        checkIn: string;
        checkOut: string;
        rooms: number;
    }): boolean {
        const property = propertyService.getById(input.propertyId);
        const roomType = property?.roomTypes.find(
            (room) => room.id === input.roomTypeId
        );

        if (!roomType) return false;

        const conflictingBookings = readBookings().filter((booking) => {
            if (booking.propertyId !== input.propertyId) return false;
            if (booking.roomTypeId !== input.roomTypeId) return false;
            if (["cancelled", "rejected"].includes(booking.bookingStatus)) {
                return false;
            }

            return overlaps(
                input.checkIn,
                input.checkOut,
                booking.checkIn,
                booking.checkOut
            );
        });

        const alreadyBooked = conflictingBookings.reduce(
            (sum, booking) => sum + booking.rooms,
            0
        );

        return roomType.totalRooms - alreadyBooked >= input.rooms;
    },

    create(input: {
        propertyId: string;
        roomTypeId: string;
        checkIn: string;
        checkOut: string;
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
        paymentMethod: "demo-online" | "pay-at-property";
    }): Booking {
        const user = authService.getCurrentUser();

        if (!user) {
            throw new Error("Please login before making a booking.");
        }

        const property = propertyService.getById(input.propertyId);
        const room = property?.roomTypes.find(
            (item) => item.id === input.roomTypeId
        );

        if (!property || !room) {
            throw new Error("Selected property or room is not available.");
        }

        if (
            !this.checkAvailability({
                propertyId: input.propertyId,
                roomTypeId: input.roomTypeId,
                checkIn: input.checkIn,
                checkOut: input.checkOut,
                rooms: input.rooms,
            })
        ) {
            throw new Error("Not enough rooms are available for these dates.");
        }

        const nights = Math.round(
            (new Date(`${input.checkOut}T00:00:00`).getTime() -
                new Date(`${input.checkIn}T00:00:00`).getTime()) /
            86400000
        );

        if (nights < 1) {
            throw new Error("Please select valid check-in and check-out dates.");
        }

        const booking: Booking = {
            id: `booking-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            bookingReference: createReference(),
            userId: user.id,
            propertyId: property.id,
            propertyName: property.name,
            roomTypeId: room.id,
            roomName: room.name,
            checkIn: input.checkIn,
            checkOut: input.checkOut,
            nights,
            adults: input.adults,
            children: input.children,
            rooms: input.rooms,
            guestName: input.guestName,
            guestEmail: input.guestEmail,
            guestPhone: input.guestPhone,
            subtotal: input.subtotal,
            taxes: input.taxes,
            discount: input.discount,
            totalAmount: input.totalAmount,
            bookingStatus: "confirmed",
            paymentStatus:
                input.paymentMethod === "demo-online" ? "paid" : "unpaid",
            createdAt: new Date().toISOString(),
        };

        saveBookings([booking, ...readBookings()]);
        return booking;
    },

    cancel(id: string): Booking {
        const user = authService.getCurrentUser();

        if (!user) {
            throw new Error("Please login first.");
        }

        const bookings = readBookings();
        const existing = bookings.find((booking) => booking.id === id);

        if (!existing || existing.userId !== user.id) {
            throw new Error("Booking was not found.");
        }

        if (["cancelled", "completed", "checked_out"].includes(existing.bookingStatus)) {
            throw new Error("This booking cannot be cancelled.");
        }

        const updated: Booking = {
            ...existing,
            bookingStatus: "cancelled",
            paymentStatus:
                existing.paymentStatus === "paid"
                    ? "partially_refunded"
                    : existing.paymentStatus,
        };

        saveBookings(
            bookings.map((booking) =>
                booking.id === id ? updated : booking
            )
        );

        return updated;
    },

    updateStatus(
        id: string,
        status: Booking["bookingStatus"]
    ): Booking[] {
        const updated = readBookings().map((booking) =>
            booking.id === id
                ? { ...booking, bookingStatus: status }
                : booking
        );

        saveBookings(updated);
        return updated;
    },

    updatePaymentStatus(
        id: string,
        status: Booking["paymentStatus"]
    ): Booking[] {
        const updated = readBookings().map((booking) =>
            booking.id === id
                ? { ...booking, paymentStatus: status }
                : booking
        );

        saveBookings(updated);
        return updated;
    },
};
