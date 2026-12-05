
"use client";

import { useEffect, useState } from "react";
import { propertyService } from "@/services/property.service";
import type { Property } from "@/types/property.types";
import { formatCurrency } from "@/lib/utils";

export default function AdminPricingPage() {
    const [properties, setProperties] = useState<Property[]>([]);

    useEffect(() => {
        setProperties(propertyService.getAllForAdmin());
    }, []);

    const updatePrice = (
        property: Property,
        roomId: string,
        price: number
    ) => {
        const rooms = property.roomTypes.map((room) =>
            room.id === roomId ? { ...room, pricePerNight: price } : room
        );

        propertyService.update(property.id, {
            roomTypes: rooms,
            pricePerNight: Math.min(...rooms.map((room) => room.pricePerNight)),
        });

        setProperties(propertyService.getAllForAdmin());
    };

    return (
        <div>
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Room pricing
            </h1>
            <p className="mt-2 text-sm text-[#77796f]">
                Update demo room prices. Changes are stored locally.
            </p>

            <div className="mt-7 space-y-5">
                {properties.map((property) => (
                    <section key={property.id} className="rounded-2xl border border-[#eae6df] bg-white p-6">
                        <h2 className="font-semibold text-[#27382f]">{property.name}</h2>
                        <div className="mt-5 space-y-4">
                            {property.roomTypes.map((room) => (
                                <label key={room.id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#f7f5ef] p-4">
                                    <span>
                                        <span className="block text-sm font-medium text-[#27382f]">{room.name}</span>
                                        <span className="mt-1 block text-xs text-[#77796f]">
                                            Current: {formatCurrency(room.pricePerNight)}
                                        </span>
                                    </span>
                                    <input
                                        type="number"
                                        min="1"
                                        defaultValue={room.pricePerNight}
                                        onBlur={(event) => {
                                            const value = Number(event.target.value);
                                            if (value > 0 && value !== room.pricePerNight) {
                                                updatePrice(property, room.id, value);
                                            }
                                        }}
                                        className="w-36 rounded-lg border border-[#e6e1d8] bg-white px-3 py-2 text-sm"
                                        aria-label={`${room.name} price`}
                                    />
                                </label>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
}
