
"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { authService, type PublicUser } from "@/services/auth.service";
import { bookingService } from "@/services/booking.service";
import type { Booking } from "@/types/booking.types";
import { formatCurrency } from "@/lib/utils";

export default function AdminCustomerDetailPage() {
    const params = useParams<{ id: string }>();
    const [customer, setCustomer] = useState<PublicUser | null>(null);
    const [bookings, setBookings] = useState<Booking[]>([]);

    useEffect(() => {
        const user = authService.getAllCustomers().find((item) => item.id === params.id);
        setCustomer(user ?? null);
        setBookings(bookingService.getAll().filter((item) => item.userId === params.id));
    }, [params.id]);

    if (!customer) {
        return <div className="rounded-xl bg-white p-8">Customer not found.</div>;
    }

    return (
        <div>
            <div className="rounded-2xl border border-[#eae6df] bg-white p-7">
                <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                    {customer.name}
                </h1>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                        <p className="text-xs text-[#77796f]">Email</p>
                        <p className="mt-1 text-sm font-medium text-[#27382f]">{customer.email}</p>
                    </div>
                    <div>
                        <p className="text-xs text-[#77796f]">Phone</p>
                        <p className="mt-1 text-sm font-medium text-[#27382f]">{customer.phone || "—"}</p>
                    </div>
                </div>
            </div>

            <div className="mt-7 rounded-2xl border border-[#eae6df] bg-white p-6">
                <h2 className="font-semibold text-[#27382f]">Customer bookings</h2>
                <p className="mt-2 text-sm text-[#77796f]">
                    {bookings.length} booking(s) ·{" "}
                    {formatCurrency(bookings.reduce((sum, item) => sum + item.totalAmount, 0))}
                </p>
                <div className="mt-5 space-y-3">
                    {bookings.map((booking) => (
                        <div key={booking.id} className="rounded-xl bg-[#f7f5ef] p-4">
                            <p className="font-medium text-[#27382f]">{booking.propertyName}</p>
                            <p className="mt-1 text-xs text-[#77796f]">
                                {booking.bookingReference} · {booking.checkIn} — {booking.checkOut}
                            </p>
                        </div>
                    ))}
                    {bookings.length === 0 && (
                        <p className="text-sm text-[#77796f]">No bookings found.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
