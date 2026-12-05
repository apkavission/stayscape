
"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "react-hot-toast";
import { AMENITIES } from "@/data/amenities";
import ConfirmModal from "@/components/modals/ConfirmModal";
import Button from "@/components/common/Button";

const KEY = "hospitality_demo_custom_amenities";

interface CustomAmenity {
    id: string;
    name: string;
    icon: string;
}

export default function AdminAmenitiesPage() {
    const [items, setItems] = useState<CustomAmenity[]>(() => {
        if (typeof window === "undefined") return [];
        try {
            return JSON.parse(localStorage.getItem(KEY) || "[]");
        } catch {
            return [];
        }
    });
    const [name, setName] = useState("");
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const save = (next: CustomAmenity[]) => {
        setItems(next);
        localStorage.setItem(KEY, JSON.stringify(next));
    };

    const add = () => {
        if (name.trim().length < 2) {
            toast.error("Enter an amenity name.");
            return;
        }

        save([
            ...items,
            {
                id: `amenity-${Date.now()}`,
                name: name.trim(),
                icon: "sparkles",
            },
        ]);
        setName("");
        toast.success("Amenity added.");
    };

    const remove = () => {
        if (!deleteId) return;
        save(items.filter((item) => item.id !== deleteId));
        setDeleteId(null);
        toast.success("Amenity removed.");
    };

    return (
        <div>
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Amenities
            </h1>
            <p className="mt-2 text-sm text-[#77796f]">
                Master amenities and custom demo amenities.
            </p>

            <div className="mt-7 rounded-2xl border border-[#eae6df] bg-white p-6">
                <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="New amenity name"
                        className="min-w-0 flex-1 rounded-xl border border-[#e6e1d8] px-4 py-3 text-sm"
                    />
                    <Button onClick={add}>
                        <Plus size={16} /> Add amenity
                    </Button>
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                    {AMENITIES.map((item) => (
                        <div key={item.id} className="rounded-xl bg-[#f7f5ef] p-4">
                            <p className="font-medium text-[#27382f]">{item.name}</p>
                            <p className="mt-1 text-xs text-[#999]">{item.id}</p>
                        </div>
                    ))}
                    {items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between gap-3 rounded-xl bg-[#f7f5ef] p-4">
                            <span className="font-medium text-[#27382f]">{item.name}</span>
                            <button
                                onClick={() => setDeleteId(item.id)}
                                className="text-red-600"
                                aria-label="Delete amenity"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <ConfirmModal
                open={Boolean(deleteId)}
                title="Delete amenity?"
                description="This custom amenity will be removed from the demo list."
                variant="danger"
                onConfirm={remove}
                onClose={() => setDeleteId(null)}
            />
        </div>
    );
}
