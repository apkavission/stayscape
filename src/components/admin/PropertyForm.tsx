
"use client";

import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";

import Button from "@/components/common/Button";
import type { Property } from "@/types/property.types";
import { propertyService } from "@/services/property.service";

const schema = Yup.object({
    name: Yup.string().required("Property name is required"),
    slug: Yup.string().matches(/^[a-z0-9-]+$/, "Use lowercase letters, numbers and hyphens").required("Slug is required"),
    category: Yup.string().oneOf(["hotel", "resort", "villa", "holiday-home"]).required(),
    location: Yup.string().required("Location is required"),
    city: Yup.string().required("City is required"),
    country: Yup.string().required("Country is required"),
    description: Yup.string().min(20, "Description must contain at least 20 characters").required(),
    shortDescription: Yup.string().max(160, "Maximum 160 characters").required(),
    coverImage: Yup.string().url("Enter a valid image URL").required("Cover image URL is required"),
    pricePerNight: Yup.number().min(1, "Price must be greater than zero").required(),
    rating: Yup.number().min(0).max(5).required(),
    reviewCount: Yup.number().min(0).integer().required(),
    status: Yup.string().oneOf(["active", "inactive"]).required(),
    roomTypes: Yup.array().of(
        Yup.object({
            name: Yup.string().required("Room name is required"),
            description: Yup.string().required("Room description is required"),
            pricePerNight: Yup.number().min(1).required("Room price is required"),
            maxAdults: Yup.number().min(1).required(),
            maxChildren: Yup.number().min(0).required(),
            totalRooms: Yup.number().min(1).required(),
            images: Yup.array().of(Yup.string().url("Enter a valid image URL")),
        })
    ).min(1, "Add at least one room type"),
});

const inputClass =
    "mt-2 w-full rounded-xl border border-[#e6e1d8] bg-white px-4 py-3 text-sm outline-none focus:border-[#bd9a68]";

const errorClass = "mt-1 text-xs text-red-600";

const defaultValues = {
    name: "",
    slug: "",
    category: "hotel",
    location: "",
    city: "",
    country: "India",
    description: "",
    shortDescription: "",
    coverImage: "",
    pricePerNight: 5000,
    rating: 0,
    reviewCount: 0,
    amenities: [] as string[],
    featured: false,
    status: "active",
    images: [] as string[],
    roomTypes: [
        {
            id: `room-${Date.now()}`,
            name: "Standard Room",
            description: "Comfortable room with essential facilities.",
            pricePerNight: 5000,
            maxAdults: 2,
            maxChildren: 1,
            totalRooms: 5,
            images: [] as string[],
        },
    ],
};

export default function PropertyForm({
    initialData,
    mode,
}: {
    initialData?: Property;
    mode: "create" | "edit";
}) {
    const router = useRouter();

    return (
        <Formik
            enableReinitialize
            initialValues={initialData ? {
                ...initialData,
                roomTypes: initialData.roomTypes.map((room) => ({
                    ...room,
                    images: room.images ?? [],
                })),
            } : defaultValues}
            validationSchema={schema}
            onSubmit={(values, helpers) => {
                try {
                    const data = {
                        ...values,
                        category: values.category as Property["category"],
                        status: values.status as Property["status"],
                        roomTypes: values.roomTypes.map((room, index) => ({
                            ...room,
                            id: room.id || `room-${Date.now()}-${index}`,
                        })),
                    };

                    if (mode === "create") {
                        propertyService.create(data as Omit<Property, "id">);
                        toast.success("Property created.");
                    } else if (initialData) {
                        propertyService.update(initialData.id, data as Partial<Property>);
                        toast.success("Property updated.");
                    }

                    router.push("/admin/properties");
                } catch (error) {
                    toast.error(error instanceof Error ? error.message : "Unable to save property.");
                } finally {
                    helpers.setSubmitting(false);
                }
            }}
        >
            {({ isSubmitting, values, setFieldValue }) => (
                <Form className="space-y-7">
                    <section className="rounded-2xl border border-[#eae6df] bg-white p-6">
                        <h2 className="text-lg font-semibold text-[#27382f]">
                            Basic information
                        </h2>

                        <div className="mt-5 grid gap-5 sm:grid-cols-2">
                            {[
                                ["name", "Property name"],
                                ["slug", "URL slug"],
                                ["location", "Location / Area"],
                                ["city", "City"],
                                ["country", "Country"],
                                ["coverImage", "Cover image URL"],
                                ["shortDescription", "Short description"],
                                ["pricePerNight", "Starting price per night"],
                                ["rating", "Rating"],
                                ["reviewCount", "Review count"],
                            ].map(([name, label]) => (
                                <label key={name} className="block text-sm font-medium text-[#27382f]">
                                    {label}
                                    <Field
                                        name={name}
                                        type={["pricePerNight", "rating", "reviewCount"].includes(name) ? "number" : "text"}
                                        className={inputClass}
                                    />
                                    <ErrorMessage name={name} component="p" className={errorClass} />
                                </label>
                            ))}

                            <label className="block text-sm font-medium text-[#27382f]">
                                Category
                                <Field as="select" name="category" className={inputClass}>
                                    <option value="hotel">Hotel</option>
                                    <option value="resort">Resort</option>
                                    <option value="villa">Villa</option>
                                    <option value="holiday-home">Holiday Home</option>
                                </Field>
                            </label>

                            <label className="block text-sm font-medium text-[#27382f]">
                                Status
                                <Field as="select" name="status" className={inputClass}>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                </Field>
                            </label>
                        </div>

                        <label className="mt-5 block text-sm font-medium text-[#27382f]">
                            Full description
                            <Field as="textarea" name="description" rows={5} className={inputClass} />
                            <ErrorMessage name="description" component="p" className={errorClass} />
                        </label>

                        <div className="mt-5 flex flex-wrap gap-5">
                            <label className="flex items-center gap-2 text-sm text-[#27382f]">
                                <Field type="checkbox" name="featured" />
                                Featured property
                            </label>
                        </div>
                    </section>

                    <section className="rounded-2xl border border-[#eae6df] bg-white p-6">
                        <h2 className="text-lg font-semibold text-[#27382f]">
                            Amenities
                        </h2>
                        <p className="mt-2 text-xs text-[#77796f]">
                            Enter amenity IDs separated by commas. Example: wifi, pool, parking.
                        </p>
                        <input
                            value={values.amenities.join(", ")}
                            onChange={(event) =>
                                setFieldValue(
                                    "amenities",
                                    event.target.value
                                        .split(",")
                                        .map((item) => item.trim())
                                        .filter(Boolean)
                                )
                            }
                            className={inputClass}
                        />
                    </section>

                    <section className="rounded-2xl border border-[#eae6df] bg-white p-6">
                        <div className="mb-5 flex items-center justify-between gap-3">
                            <h2 className="text-lg font-semibold text-[#27382f]">
                                Room types
                            </h2>
                        </div>

                        <FieldArray name="roomTypes">
                            {({ push, remove }) => (
                                <div className="space-y-6">
                                    {values.roomTypes.map((room, index) => (
                                        <div key={room.id || index} className="rounded-xl border border-[#eeeae3] p-5">
                                            <div className="mb-4 flex items-center justify-between">
                                                <h3 className="font-semibold text-[#27382f]">
                                                    Room {index + 1}
                                                </h3>
                                                {values.roomTypes.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => remove(index)}
                                                        className="text-red-600"
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                )}
                                            </div>

                                            <div className="grid gap-4 sm:grid-cols-2">
                                                {[
                                                    ["name", "Room name", "text"],
                                                    ["pricePerNight", "Price per night", "number"],
                                                    ["maxAdults", "Maximum adults", "number"],
                                                    ["maxChildren", "Maximum children", "number"],
                                                    ["totalRooms", "Total rooms", "number"],
                                                ].map(([field, label, type]) => (
                                                    <label key={field} className="block text-sm font-medium text-[#27382f]">
                                                        {label}
                                                        <Field
                                                            name={`roomTypes.${index}.${field}`}
                                                            type={type}
                                                            className={inputClass}
                                                        />
                                                        <ErrorMessage
                                                            name={`roomTypes.${index}.${field}`}
                                                            component="p"
                                                            className={errorClass}
                                                        />
                                                    </label>
                                                ))}
                                            </div>

                                            <label className="mt-4 block text-sm font-medium text-[#27382f]">
                                                Room description
                                                <Field
                                                    as="textarea"
                                                    name={`roomTypes.${index}.description`}
                                                    rows={3}
                                                    className={inputClass}
                                                />
                                                <ErrorMessage
                                                    name={`roomTypes.${index}.description`}
                                                    component="p"
                                                    className={errorClass}
                                                />
                                            </label>
                                        </div>
                                    ))}

                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={() =>
                                            push({
                                                id: `room-${Date.now()}`,
                                                name: "",
                                                description: "",
                                                pricePerNight: 5000,
                                                maxAdults: 2,
                                                maxChildren: 0,
                                                totalRooms: 1,
                                                images: [],
                                            })
                                        }
                                    >
                                        <Plus size={16} /> Add room type
                                    </Button>
                                </div>
                            )}
                        </FieldArray>
                    </section>

                    <div className="flex flex-wrap gap-3">
                        <Button type="submit" loading={isSubmitting}>
                            {mode === "create" ? "Create property" : "Save changes"}
                        </Button>
                        <Button type="button" variant="outline" onClick={() => router.push("/admin/properties")}>
                            Cancel
                        </Button>
                    </div>
                </Form>
            )}
        </Formik>
    );
}
