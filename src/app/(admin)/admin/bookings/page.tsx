
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { bookingService } from "@/services/booking.service";
import type { Booking } from "@/types/booking.types";
import { formatCurrency } from "@/lib/utils";

export default function AdminBookingsPage() {
    const [bookings, setBookings] = useState<Booking[]>([]);

    useEffect(() => {
        setBookings(bookingService.getAll());
    }, []);

    return (
        <div>
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Bookings
            </h1>
            <p className="mt-2 text-sm text-[#77796f]">
                View and manage all demo reservations.
            </p>

            <div className="mt-7 overflow-x-auto rounded-2xl border border-[#eae6df] bg-white">
                <table className="w-full min-w-[850px] text-left text-sm">
                    <thead className="bg-[#f2f0e9] text-xs uppercase text-[#77796f]">
                        <tr>
                            <th className="p-4">Reference</th>
                            <th className="p-4">Property / Guest</th>
                            <th className="p-4">Dates</th>
                            <th className="p-4">Amount</th>
                            <th className="p-4">Booking status</th>
                            <th className="p-4">Payment</th>
                            <th className="p-4">Details</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eeeae3]">
                        {bookings.map((booking) => (
                            <tr key={booking.id}>
                                <td className="p-4 font-mono text-xs">{booking.bookingReference}</td>
                                <td className="p-4">
                                    <p className="font-semibold text-[#27382f]">{booking.propertyName}</p>
                                    <p className="mt-1 text-xs text-[#77796f]">{booking.guestName}</p>
                                </td>
                                <td className="p-4 text-xs">
                                    {booking.checkIn}<br />to {booking.checkOut}
                                </td>
                                <td className="p-4">{formatCurrency(booking.totalAmount)}</td>
                                <td className="p-4 capitalize">{booking.bookingStatus.replace("_", " ")}</td>
                                <td className="p-4 capitalize">{booking.paymentStatus.replace("_", " ")}</td>
                                <td className="p-4">
                                    <Link href={`/admin/bookings/${booking.id}`} className="font-semibold text-[#bd9a68]">
                                        View
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {bookings.length === 0 && (
                    <p className="p-10 text-center text-sm text-[#77796f]">
                        No bookings found.
                    </p>
                )}
            </div>
        </div>
    );
}
