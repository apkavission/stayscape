
"use client";

import { useParams } from "next/navigation";
import { propertyService } from "@/services/property.service";
import PropertyForm from "@/components/admin/PropertyForm";

export default function EditPropertyPage() {
    const params = useParams<{ id: string }>();
    const property = propertyService
        .getAllForAdmin()
        .find((item) => item.id === params.id);

    if (!property) {
        return (
            <div className="rounded-2xl bg-white p-10 text-center text-sm text-[#77796f]">
                Property not found.
            </div>
        );
    }

    return (
        <div>
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Edit property
            </h1>
            <p className="mt-2 text-sm text-[#77796f]">{property.name}</p>
            <div className="mt-7">
                <PropertyForm mode="edit" initialData={property} />
            </div>
        </div>
    );
}
