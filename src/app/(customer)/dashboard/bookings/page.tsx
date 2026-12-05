
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarDays, ArrowRight } from "lucide-react";
import { bookingService } from "@/services/booking.service";
import type { Booking } from "@/types/booking.types";
import { formatCurrency } from "@/lib/utils";

export default function CustomerBookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);

    useEffect(() => {
        setBookings(bookingService.getMine());
    }, []);

    return (
        <div>
            <h2 className="heading-font text-2xl font-semibold text-[#27382f]">
                My bookings
            </h2>
            <p className="mt-2 text-sm text-[#77796f]">
                Review your current and previous reservations.
            </p>

            <div className="mt-7 space-y-4">
                {bookings.length === 0 ? (
                    <div className="rounded-2xl border border-[#eae6df] bg-white py-14 text-center">
                        <CalendarDays size={34} className="mx-auto text-[#bd9a68]" />
                        <p className="mt-4 font-semibold text-[#27382f]">
                            No bookings available
                        </p>
                        <Link href="/explore" className="btn-primary mt-5 inline-flex">
                            Explore stays
                        </Link>
                    </div>
                ) : bookings.map((booking) => (
                    <Link
                        href={`/dashboard/bookings/${booking.id}`}
                        key={booking.id}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#eae6df] bg-white p-5 transition hover:shadow-md"
                    >
                        <div>
                            <h3 className="font-semibold text-[#27382f]">
                                {booking.propertyName}
                            </h3>
                            <p className="mt-1 text-xs text-[#77796f]">
                                {booking.roomName} · {booking.rooms} room(s)
                            </p>
                            <p className="mt-2 text-xs text-[#77796f]">
                                {booking.checkIn} to {booking.checkOut}
                            </p>
                            <p className="mt-2 font-mono text-xs text-[#999]">
                                {booking.bookingReference}
                            </p>
                        </div>

                        <div className="text-right">
                            <p className="font-semibold text-[#27382f]">
                                {formatCurrency(booking.totalAmount)}
                            </p>
                            <span className="mt-2 inline-block rounded-full bg-[#f2f0e9] px-3 py-1 text-xs capitalize text-[#55594f]">
                                {booking.bookingStatus.replace("_", " ")}
                            </span>
                        </div>
                        <ArrowRight size={17} className="text-[#bd9a68]" />
                    </Link>
                ))}
            </div>
        </div>
    );
}
