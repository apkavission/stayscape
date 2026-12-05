
"use client";

import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { Trash2 } from "lucide-react";

import { offerService } from "@/services/offer.service";
import type { Offer } from "@/data/offers";
import Button from "@/components/common/Button";
import ConfirmModal from "@/components/modals/ConfirmModal";
import { formatCurrency } from "@/lib/utils";

const schema = Yup.object({
    code: Yup.string().trim().uppercase().required("Code is required"),
    title: Yup.string().required("Title is required"),
    description: Yup.string().required("Description is required"),
    discountType: Yup.string().oneOf(["percentage", "fixed"]).required(),
    discountValue: Yup.number().min(1).required(),
    minimumBookingAmount: Yup.number().min(0).required(),
    validFrom: Yup.string().required(),
    validUntil: Yup.string().required(),
    category: Yup.string().required(),
});

const field =
    "mt-2 w-full rounded-xl border border-[#e6e1d8] px-4 py-3 text-sm";

export default function AdminOffersPage() {
    const [offers, setOffers] = useState<Offer[]>([]);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const refresh = () => setOffers(offerService.getAll());

    useEffect(() => refresh(), []);

    const deleteOffer = () => {
        if (!deleteId) return;
        offerService.delete(deleteId);
        refresh();
        setDeleteId(null);
        toast.success("Offer deleted.");
    };

    return (
        <div>
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Offers and coupons
            </h1>
            <p className="mt-2 text-sm text-[#77796f]">
                Create and manage demo discount codes.
            </p>

            <div className="mt-7 rounded-2xl border border-[#eae6df] bg-white p-6">
                <h2 className="font-semibold text-[#27382f]">Create offer</h2>

                <Formik
                    initialValues={{
                        code: "",
                        title: "",
                        description: "",
                        discountType: "percentage",
                        discountValue: 10,
                        minimumBookingAmount: 0,
                        maximumDiscount: 0,
                        validFrom: new Date().toISOString().slice(0, 10),
                        validUntil: "2027-12-31",
                        active: true,
                        category: "All Stays",
                    }}
                    validationSchema={schema}
                    onSubmit={(values, helpers) => {
                        try {
                            offerService.create({
                                ...values,
                                code: values.code.trim().toUpperCase(),
                                discountType: values.discountType as Offer["discountType"],
                                maximumDiscount: values.maximumDiscount || undefined,
                            });
                            refresh();
                            helpers.resetForm();
                            toast.success("Offer created.");
                        } catch {
                            toast.error("Unable to create offer.");
                        } finally {
                            helpers.setSubmitting(false);
                        }
                    }}
                >
                    {({ isSubmitting }) => (
                        <Form className="mt-5 grid gap-4 sm:grid-cols-2">
                            {[
                                ["code", "Coupon code"],
                                ["title", "Offer title"],
                                ["description", "Description"],
                                ["discountValue", "Discount value"],
                                ["minimumBookingAmount", "Minimum booking amount"],
                                ["maximumDiscount", "Maximum discount (optional)"],
                                ["validFrom", "Valid from"],
                                ["validUntil", "Valid until"],
                                ["category", "Category"],
                            ].map(([name, label]) => (
                                <label key={name} className="block text-sm font-medium text-[#27382f]">
                                    {label}
                                    <Field
                                        name={name}
                                        type={["validFrom", "validUntil"].includes(name) ? "date" : ["discountValue", "minimumBookingAmount", "maximumDiscount"].includes(name) ? "number" : "text"}
                                        className={field}
                                    />
                                    <ErrorMessage name={name} component="p" className="mt-1 text-xs text-red-600" />
                                </label>
                            ))}

                            <label className="block text-sm font-medium text-[#27382f]">
                                Discount type
                                <Field as="select" name="discountType" className={field}>
                                    <option value="percentage">Percentage</option>
                                    <option value="fixed">Fixed amount</option>
                                </Field>
                            </label>

                            <label className="flex items-center gap-2 text-sm text-[#27382f]">
                                <Field type="checkbox" name="active" />
                                Active offer
                            </label>

                            <div className="sm:col-span-2">
                                <Button type="submit" loading={isSubmitting}>
                                    Create offer
                                </Button>
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>

            <div className="mt-7 space-y-3">
                {offers.map((offer) => (
                    <div key={offer.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#eae6df] bg-white p-5">
                        <div>
                            <p className="font-semibold text-[#27382f]">{offer.title}</p>
                            <p className="mt-1 font-mono text-xs text-[#bd9a68]">{offer.code}</p>
                            <p className="mt-2 text-xs text-[#77796f]">
                                {offer.discountType === "percentage"
                                    ? `${offer.discountValue}% off`
                                    : `${formatCurrency(offer.discountValue)} off`}
                                {" · "}Minimum {formatCurrency(offer.minimumBookingAmount)}
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => {
                                    offerService.update(offer.id, { active: !offer.active });
                                    refresh();
                                }}
                                className={`rounded-full px-3 py-1 text-xs ${offer.active ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-600"
                                    }`}
                            >
                                {offer.active ? "Active" : "Inactive"}
                            </button>
                            <button
                                onClick={() => setDeleteId(offer.id)}
                                className="text-red-600"
                                aria-label="Delete offer"
                            >
                                <Trash2 size={17} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <ConfirmModal
                open={Boolean(deleteId)}
                title="Delete offer?"
                description="This coupon will be removed from the demo offer list."
                variant="danger"
                onConfirm={deleteOffer}
                onClose={() => setDeleteId(null)}
            />
        </div>
    );
}
