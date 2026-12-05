
"use client";

import { useEffect, useState } from "react";
import { propertyService } from "@/services/property.service";
import { bookingService } from "@/services/booking.service";
import type { Property } from "@/types/property.types";

export default function AdminInventoryPage() {
    const [properties, setProperties] = useState<Property[]>([]);
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        setProperties(propertyService.getAllForAdmin());
    }, [refreshKey]);

    const bookings = bookingService.getAll();

    return (
        <div>
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Room inventory
            </h1>
            <p className="mt-2 text-sm text-[#77796f]">
                Inventory overview based on property room counts and local demo bookings.
            </p>

            <button
                onClick={() => setRefreshKey((value) => value + 1)}
                className="mt-5 rounded-lg border border-[#e6e1d8] bg-white px-4 py-2 text-xs font-semibold"
            >
                Refresh inventory
            </button>

            <div className="mt-6 space-y-5">
                {properties.map((property) => (
                    <section key={property.id} className="rounded-2xl border border-[#eae6df] bg-white p-6">
                        <h2 className="font-semibold text-[#27382f]">{property.name}</h2>

                        <div className="mt-5 space-y-3">
                            {property.roomTypes.map((room) => {
                                const booked = bookings
                                    .filter(
                                        (booking) =>
                                            booking.propertyId === property.id &&
                                            booking.roomTypeId === room.id &&
                                            !["cancelled", "rejected"].includes(booking.bookingStatus)
                                    )
                                    .reduce((sum, booking) => sum + booking.rooms, 0);

                                const available = Math.max(0, room.totalRooms - booked);

                                return (
                                    <div key={room.id} className="rounded-xl bg-[#f7f5ef] p-4">
                                        <div className="flex flex-wrap justify-between gap-3">
                                            <p className="font-medium text-[#27382f]">{room.name}</p>
                                            <p className="text-sm text-[#77796f]">
                                                {available} available / {room.totalRooms} total
                                            </p>
                                        </div>
                                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e5e1d8]">
                                            <div
                                                className="h-full rounded-full bg-[#bd9a68]"
                                                style={{
                                                    width: `${Math.min(100, (available / room.totalRooms) * 100)}%`,
                                                }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
}
