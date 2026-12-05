
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { propertyService } from "@/services/property.service";
import type { Property } from "@/types/property.types";
import { formatCurrency } from "@/lib/utils";

export default function AdminRoomsPage() {
    const [properties, setProperties] = useState<Property[]>([]);

    useEffect(() => {
        setProperties(propertyService.getAllForAdmin());
    }, []);

    const rooms = properties.flatMap((property) =>
        property.roomTypes.map((room) => ({ ...room, propertyName: property.name }))
    );

    return (
        <div>
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Room types
            </h1>
            <p className="mt-2 text-sm text-[#77796f]">
                Room types are created and managed through property editing.
            </p>

            <div className="mt-7 space-y-3">
                {rooms.map((room) => (
                    <div key={room.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#eae6df] bg-white p-5">
                        <div>
                            <p className="font-semibold text-[#27382f]">{room.name}</p>
                            <p className="mt-1 text-xs text-[#77796f]">{room.propertyName}</p>
                            <p className="mt-1 text-xs text-[#77796f]">
                                Capacity: {room.maxAdults} adults, {room.maxChildren} children · {room.totalRooms} rooms
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="font-semibold text-[#27382f]">{formatCurrency(room.pricePerNight)}</p>
                            <Link
                                href="/admin/properties"
                                className="mt-2 inline-block text-xs font-semibold text-[#bd9a68]"
                            >
                                Edit property
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
