
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Plus, Pencil, Trash2, Eye } from "lucide-react";
import { toast } from "react-hot-toast";

import { propertyService } from "@/services/property.service";
import type { Property } from "@/types/property.types";
import ConfirmModal from "@/components/modals/ConfirmModal";
import Button from "@/components/common/Button";
import { formatCurrency } from "@/lib/utils";

export default function AdminPropertiesPage() {
    const [properties, setProperties] = useState<Property[]>([]);
    const [deleteId, setDeleteId] = useState<string | null>(null);
    const [deleting, setDeleting] = useState(false);

    const refresh = () => setProperties(propertyService.getAllForAdmin());

    useEffect(() => {
        refresh();
    }, []);

    const handleDelete = () => {
        if (!deleteId) return;

        setDeleting(true);
        try {
            propertyService.delete(deleteId);
            refresh();
            setDeleteId(null);
            toast.success("Property deleted.");
        } catch {
            toast.error("Unable to delete property.");
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                        Properties
                    </h1>
                    <p className="mt-2 text-sm text-[#77796f]">
                        Manage hotels, resorts, villas and holiday homes.
                    </p>
                </div>
                <Link href="/admin/properties/new" className="btn-primary inline-flex items-center gap-2">
                    <Plus size={17} /> Add property
                </Link>
            </div>

            <div className="mt-7 overflow-x-auto rounded-2xl border border-[#eae6df] bg-white">
                <table className="w-full min-w-[760px] text-left text-sm">
                    <thead className="bg-[#f2f0e9] text-xs uppercase tracking-wider text-[#77796f]">
                        <tr>
                            <th className="p-4">Property</th>
                            <th className="p-4">Category</th>
                            <th className="p-4">Price / night</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eeeae3]">
                        {properties.map((property) => (
                            <tr key={property.id}>
                                <td className="p-4">
                                    <p className="font-semibold text-[#27382f]">{property.name}</p>
                                    <p className="mt-1 text-xs text-[#77796f]">{property.city}</p>
                                </td>
                                <td className="p-4 capitalize">{property.category.replace("-", " ")}</td>
                                <td className="p-4">{formatCurrency(property.pricePerNight)}</td>
                                <td className="p-4">
                                    <span className={`rounded-full px-3 py-1 text-xs ${property.status === "active"
                                            ? "bg-green-50 text-green-700"
                                            : "bg-gray-100 text-gray-600"
                                        }`}>
                                        {property.status}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <Link href={`/admin/properties/${property.id}`} title="View">
                                            <Eye size={17} />
                                        </Link>
                                        <Link href={`/admin/properties/${property.id}/edit`} title="Edit">
                                            <Pencil size={17} />
                                        </Link>
                                        <button
                                            onClick={() => setDeleteId(property.id)}
                                            title="Delete"
                                            className="text-red-600"
                                        >
                                            <Trash2 size={17} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {properties.length === 0 && (
                    <p className="p-10 text-center text-sm text-[#77796f]">
                        No properties found.
                    </p>
                )}
            </div>

            <ConfirmModal
                open={Boolean(deleteId)}
                title="Delete this property?"
                description="This property will be removed from the local demo listing."
                confirmText="Delete property"
                variant="danger"
                loading={deleting}
                onConfirm={handleDelete}
                onClose={() => setDeleteId(null)}
            />
        </div>
    );
}
