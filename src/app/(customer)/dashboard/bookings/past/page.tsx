
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { bookingService } from "@/services/booking.service";
import type { Booking } from "@/types/booking.types";
import { formatCurrency } from "@/lib/utils";

export default function PastBookingsPage() {
    const [items, setItems] = useState<Booking[]>([]);

    useEffect(() => {
        setItems(bookingService.getPast());
    }, []);

    return (
        <div>
            <h2 className="heading-font text-2xl font-semibold text-[#27382f]">
                Past stays
            </h2>
            <p className="mt-2 text-sm text-[#77796f]">
                Your completed and previous reservations.
            </p>

            <div className="mt-7 space-y-4">
                {items.length === 0 ? (
                    <div className="rounded-2xl border border-[#eae6df] bg-white p-10 text-center text-sm text-[#77796f]">
                        No past stays found.
                    </div>
                ) : items.map((booking) => (
                    <Link
                        key={booking.id}
                        href={`/dashboard/bookings/${booking.id}`}
                        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#eae6df] bg-white p-5 hover:shadow-md"
                    >
                        <div>
                            <h3 className="font-semibold text-[#27382f]">{booking.propertyName}</h3>
                            <p className="mt-2 text-xs text-[#77796f]">
                                {booking.checkIn} — {booking.checkOut}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="font-semibold text-[#27382f]">{formatCurrency(booking.totalAmount)}</p>
                            <p className="mt-1 text-xs capitalize text-[#77796f]">{booking.bookingStatus}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
