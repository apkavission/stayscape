
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { bookingService } from "@/services/booking.service";
import type { Booking } from "@/types/booking.types";
import { formatCurrency } from "@/lib/utils";

export default function UpcomingBookingsPage() {
    const [items, setItems] = useState<Booking[]>([]);

    useEffect(() => {
        setItems(bookingService.getUpcoming());
    }, []);

    return (
        <div>
            <h2 className="heading-font text-2xl font-semibold text-[#27382f]">
                Upcoming stays
            </h2>
            <p className="mt-2 text-sm text-[#77796f]">
                Your upcoming confirmed and pending stays.
            </p>

            <div className="mt-7 space-y-4">
                {items.length === 0 ? (
                    <div className="rounded-2xl border border-[#eae6df] bg-white p-10 text-center text-sm text-[#77796f]">
                        You have no upcoming stays.
                    </div>
                ) : items.map((booking) => (
                    <Link
                        key={booking.id}
                        href={`/dashboard/bookings/${booking.id}`}
                        className="block rounded-2xl border border-[#eae6df] bg-white p-5 hover:shadow-md"
                    >
                        <div className="flex flex-wrap justify-between gap-4">
                            <div>
                                <h3 className="font-semibold text-[#27382f]">{booking.propertyName}</h3>
                                <p className="mt-2 text-xs text-[#77796f]">
                                    {booking.checkIn} — {booking.checkOut}
                                </p>
                            </div>
                            <p className="font-semibold text-[#27382f]">
                                {formatCurrency(booking.totalAmount)}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
