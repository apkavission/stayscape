
"use client";

import { useEffect, useState } from "react";
import { Bell, CalendarCheck, Heart, Info } from "lucide-react";
import { bookingService } from "@/services/booking.service";

export default function NotificationsPage() {
    const [items, setItems] = useState<
        { id: string; title: string; message: string; date: string; type: string }[]
    >([]);

    useEffect(() => {
        const bookings = bookingService.getMine();

        setItems(
            bookings.map((booking) => ({
                id: booking.id,
                title: "Booking created",
                message: `Your booking at ${booking.propertyName} has been recorded.`,
                date: booking.createdAt,
                type: "booking",
            }))
        );
    }, []);

    const Icon =
        items.length > 0 ? CalendarCheck : Bell;

    return (
        <div>
            <h2 className="heading-font text-2xl font-semibold text-[#27382f]">
                Notifications
            </h2>
            <p className="mt-2 text-sm text-[#77796f]">
                Booking updates and account activity.
            </p>

            <div className="mt-7 space-y-3">
                {items.length === 0 ? (
                    <div className="rounded-2xl border border-[#eae6df] bg-white p-10 text-center">
                        <Bell size={32} className="mx-auto text-[#bd9a68]" />
                        <p className="mt-4 font-semibold text-[#27382f]">No notifications</p>
                        <p className="mt-2 text-sm text-[#77796f]">
                            New activity will appear here.
                        </p>
                    </div>
                ) : items.map((item) => (
                    <article key={item.id} className="flex gap-4 rounded-2xl border border-[#eae6df] bg-white p-5">
                        <span className="rounded-xl bg-[#f2f0e9] p-3 text-[#bd9a68]">
                            <Icon size={19} />
                        </span>
                        <div>
                            <h3 className="font-semibold text-[#27382f]">{item.title}</h3>
                            <p className="mt-1 text-sm text-[#77796f]">{item.message}</p>
                            <p className="mt-2 text-xs text-[#999]">
                                {new Date(item.date).toLocaleString()}
                            </p>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
