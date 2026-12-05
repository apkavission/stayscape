
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { toast } from "react-hot-toast";
import type { Booking } from "@/types/booking.types";
import { bookingService } from "@/services/booking.service";
import Button from "@/components/common/Button";
import { formatCurrency } from "@/lib/utils";

const statuses = [
    "pending",
    "confirmed",
    "checked_in",
    "checked_out",
    "completed",
    "cancelled",
    "rejected",
    "no_show",
] as const;

export default function AdminBookingDetailPage() {
    const params = useParams<{ id: string }>();
    const [booking, setBooking] = useState<Booking | null>(null);
    const [status, setStatus] = useState<Booking["bookingStatus"]>("pending");

    useEffect(() => {
        const item = bookingService.getById(params.id) ?? null;
        setBooking(item);
        if (item) setStatus(item.bookingStatus);
    }, [params.id]);

    if (!booking) {
        return <div className="rounded-xl bg-white p-8">Booking not found.</div>;
    }

    const saveStatus = () => {
        bookingService.updateStatus(booking.id, status);
        setBooking({ ...booking, bookingStatus: status });
        toast.success("Booking status updated.");
    };

    return (
        <div className="rounded-2xl border border-[#eae6df] bg-white p-7">
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Booking details
            </h1>
            <p className="mt-2 font-mono text-xs text-[#77796f]">
                {booking.bookingReference}
            </p>

            <div className="mt-7 grid gap-6 sm:grid-cols-2">
                <div>
                    <p className="text-xs text-[#77796f]">Property</p>
                    <p className="mt-1 font-semibold text-[#27382f]">{booking.propertyName}</p>
                </div>
                <div>
                    <p className="text-xs text-[#77796f]">Guest</p>
                    <p className="mt-1 font-semibold text-[#27382f]">{booking.guestName}</p>
                </div>
                <div>
                    <p className="text-xs text-[#77796f]">Email</p>
                    <p className="mt-1 text-sm text-[#27382f]">{booking.guestEmail}</p>
                </div>
                <div>
                    <p className="text-xs text-[#77796f]">Phone</p>
                    <p className="mt-1 text-sm text-[#27382f]">{booking.guestPhone}</p>
                </div>
                <div>
                    <p className="text-xs text-[#77796f]">Dates</p>
                    <p className="mt-1 text-sm text-[#27382f]">{booking.checkIn} — {booking.checkOut}</p>
                </div>
                <div>
                    <p className="text-xs text-[#77796f]">Total</p>
                    <p className="mt-1 font-semibold text-[#27382f]">{formatCurrency(booking.totalAmount)}</p>
                </div>
            </div>

            <div className="mt-8 border-t border-[#eeeae3] pt-6">
                <h2 className="font-semibold text-[#27382f]">Update booking status</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                    <select
                        value={status}
                        onChange={(event) => setStatus(event.target.value as Booking["bookingStatus"])}
                        className="min-w-48 rounded-xl border border-[#e6e1d8] px-4 py-3 text-sm"
                    >
                        {statuses.map((item) => (
                            <option key={item} value={item}>{item.replace("_", " ")}</option>
                        ))}
                    </select>
                    <Button onClick={saveStatus}>Save status</Button>
                </div>
            </div>
        </div>
    );
}
