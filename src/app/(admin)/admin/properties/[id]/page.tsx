
"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { propertyService } from "@/services/property.service";
import { formatCurrency } from "@/lib/utils";

export default function AdminPropertyDetailPage() {
    const params = useParams<{ id: string }>();
    const property = propertyService
        .getAllForAdmin()
        .find((item) => item.id === params.id);

    if (!property) {
        return <p className="rounded-xl bg-white p-8">Property not found.</p>;
    }

    return (
        <div className="rounded-2xl border border-[#eae6df] bg-white p-7">
            <div className="flex flex-wrap justify-between gap-4">
                <div>
                    <h1 className="heading-font text-3xl font-semibold text-[#27382f]">
                        {property.name}
                    </h1>
                    <p className="mt-2 text-sm text-[#77796f]">
                        {property.location}, {property.city}, {property.country}
                    </p>
                </div>
                <Link
                    href={`/admin/properties/${property.id}/edit`}
                    className="btn-primary"
                >
                    Edit property
                </Link>
            </div>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div>
                    <p className="text-xs text-[#77796f]">Category</p>
                    <p className="mt-1 font-medium capitalize text-[#27382f]">
                        {property.category.replace("-", " ")}
                    </p>
                </div>
                <div>
                    <p className="text-xs text-[#77796f]">Starting price</p>
                    <p className="mt-1 font-medium text-[#27382f]">
                        {formatCurrency(property.pricePerNight)}
                    </p>
                </div>
                <div>
                    <p className="text-xs text-[#77796f]">Rating</p>
                    <p className="mt-1 font-medium text-[#27382f]">{property.rating}/5</p>
                </div>
                <div>
                    <p className="text-xs text-[#77796f]">Status</p>
                    <p className="mt-1 font-medium capitalize text-[#27382f]">{property.status}</p>
                </div>
            </div>

            <div className="mt-8 border-t border-[#eeeae3] pt-6">
                <h2 className="font-semibold text-[#27382f]">Description</h2>
                <p className="mt-3 text-sm leading-7 text-[#77796f]">
                    {property.description}
                </p>
            </div>

            <div className="mt-8 border-t border-[#eeeae3] pt-6">
                <h2 className="font-semibold text-[#27382f]">Room types</h2>
                <div className="mt-4 space-y-3">
                    {property.roomTypes.map((room) => (
                        <div key={room.id} className="rounded-xl bg-[#f7f5ef] p-4">
                            <div className="flex justify-between gap-3">
                                <p className="font-medium text-[#27382f]">{room.name}</p>
                                <p className="font-semibold text-[#27382f]">
                                    {formatCurrency(room.pricePerNight)}
                                </p>
                            </div>
                            <p className="mt-2 text-xs text-[#77796f]">
                                {room.totalRooms} rooms · Up to {room.maxAdults} adults
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
