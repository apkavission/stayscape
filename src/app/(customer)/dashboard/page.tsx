
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarCheck, Clock, Heart, Wallet, ArrowRight } from "lucide-react";
import { authService } from "@/services/auth.service";
import { bookingService } from "@/services/booking.service";
import { wishlistService } from "@/services/wishlist.service";
import type { Booking } from "@/types/booking.types";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
    const [name, setName] = useState("");
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [wishlistCount, setWishlistCount] = useState(0);

    useEffect(() => {
        setName(authService.getCurrentUser()?.name ?? "");
        setBookings(bookingService.getMine());
        setWishlistCount(wishlistService.getAll().length);
    }, []);

    const upcoming = bookings.filter(
        (booking) =>
            booking.checkIn >= new Date().toISOString().slice(0, 10) &&
            !["cancelled", "rejected", "completed"].includes(booking.bookingStatus)
    );

    const stats = [
        { title: "Total Bookings", value: bookings.length, icon: CalendarCheck },
        { title: "Upcoming Stays", value: upcoming.length, icon: Clock },
        { title: "Saved Properties", value: wishlistCount, icon: Heart },
        {
            title: "Total Booking Value",
            value: formatCurrency(
                bookings.reduce((sum, booking) => sum + booking.totalAmount, 0)
            ),
            icon: Wallet,
        },
    ];

    return (
        <div>
            <div className="mb-8">
                <h2 className="heading-font text-2xl font-semibold text-[#27382f]">
                    Welcome, {name || "Guest"}
                </h2>
                <p className="mt-2 text-sm text-[#77796f]">
                    Here is an overview of your travel activity.
                </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                {stats.map((stat) => (
                    <div key={stat.title} className="rounded-2xl border border-[#eae6df] bg-white p-5">
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-[#77796f]">{stat.title}</span>
                            <stat.icon size={20} className="text-[#bd9a68]" />
                        </div>
                        <p className="mt-4 text-2xl font-semibold text-[#27382f]">
                            {stat.value}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-8 rounded-2xl border border-[#eae6df] bg-white p-6">
                <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-[#27382f]">
                        Recent bookings
                    </h3>
                    <Link href="/dashboard/bookings" className="text-xs font-semibold text-[#bd9a68]">
                        View all
                    </Link>
                </div>

                {bookings.length === 0 ? (
                    <div className="py-12 text-center">
                        <CalendarCheck size={35} className="mx-auto text-[#bd9a68]" />
                        <p className="mt-4 font-semibold text-[#27382f]">
                            No bookings yet
                        </p>
                        <p className="mt-2 text-sm text-[#77796f]">
                            Start exploring and plan your next stay.
                        </p>
                        <Link href="/explore" className="btn-primary mt-5 inline-flex">
                            Explore stays
                        </Link>
                    </div>
                ) : (
                    <div className="mt-5 divide-y divide-[#eeeae3]">
                        {bookings.slice(0, 5).map((booking) => (
                            <Link
                                key={booking.id}
                                href={`/dashboard/bookings/${booking.id}`}
                                className="flex flex-wrap items-center justify-between gap-4 py-5"
                            >
                                <div>
                                    <p className="font-semibold text-[#27382f]">
                                        {booking.propertyName}
                                    </p>
                                    <p className="mt-1 text-xs text-[#77796f]">
                                        {booking.checkIn} — {booking.checkOut}
                                    </p>
                                    <p className="mt-1 font-mono text-xs text-[#999]">
                                        {booking.bookingReference}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-[#27382f]">
                                        {formatCurrency(booking.totalAmount)}
                                    </p>
                                    <span className="mt-1 inline-block text-xs capitalize text-[#77796f]">
                                        {booking.bookingStatus.replace("_", " ")}
                                    </span>
                                </div>
                                <ArrowRight size={16} className="text-[#bd9a68]" />
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
