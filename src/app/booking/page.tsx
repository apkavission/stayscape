
"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Check, CreditCard, Hotel, ShieldCheck } from "lucide-react";
import { toast } from "react-hot-toast";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import PageLoader from "@/components/loaders/PageLoader";
import { propertyService } from "@/services/property.service";
import { pricingService } from "@/services/pricing.service";
import { bookingService } from "@/services/booking.service";
import { authService } from "@/services/auth.service";
import { offerService } from "@/services/offer.service";
import { formatCurrency } from "@/lib/utils";

const schema = Yup.object({
    guestName: Yup.string().trim().min(2, "Enter your full name").required("Guest name is required"),
    guestEmail: Yup.string().email("Enter a valid email").required("Email is required"),
    guestPhone: Yup.string().trim().min(7, "Enter a valid phone number").required("Phone is required"),
    paymentMethod: Yup.string().oneOf(["demo-online", "pay-at-property"]).required(),
});

const fieldClass =
    "mt-2 w-full rounded-xl border border-[#e6e1d8] px-4 py-3 text-sm outline-none focus:border-[#bd9a68]";

function BookingContent() {
    const router = useRouter();
    const params = useSearchParams();

    const propertyId = params.get("property") ?? "";
    const roomId = params.get("room") ?? "";
    const checkIn = params.get("checkIn") ?? "";
    const checkOut = params.get("checkOut") ?? "";
    const adults = Number(params.get("adults") ?? 2);
    const children = Number(params.get("children") ?? 0);
    const rooms = Number(params.get("rooms") ?? 1);

    const property = propertyService.getById(propertyId);
    const room = property?.roomTypes.find((item) => item.id === roomId);
    const [coupon, setCoupon] = useState("");
    const [appliedCoupon, setAppliedCoupon] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const user = authService.getCurrentUser();

    const pricing = useMemo(() => {
        if (!room || !checkIn || !checkOut) return null;

        try {
            return pricingService.calculate({
                pricePerNight: room.pricePerNight,
                checkIn,
                checkOut,
                rooms,
            });
        } catch {
            return null;
        }
    }, [room, checkIn, checkOut, rooms]);

    const discount = useMemo(() => {
        if (!pricing || !appliedCoupon) return 0;

        const today = new Date().toISOString().slice(0, 10);

        const offer = offerService.getAll().find(
            (item) =>
                item.code === appliedCoupon &&
                item.active &&
                item.validFrom <= today &&
                item.validUntil >= today
        );

        if (!offer || pricing.subtotal < offer.minimumBookingAmount) {
            return 0;
        }

        const raw =
            offer.discountType === "percentage"
                ? (pricing.subtotal * offer.discountValue) / 100
                : offer.discountValue;

        return Math.min(
            raw,
            offer.maximumDiscount ?? raw,
            pricing.subtotal
        );
    }, [pricing, appliedCoupon]);

    const tax = pricing
        ? Math.round(((pricing.subtotal - discount) * 12) / 100)
        : 0;

    const total = pricing
        ? pricing.subtotal - discount + tax
        : 0;

    if (!user) {
        return (
            <Container className="py-24 text-center">
                <h1 className="heading-font text-3xl font-semibold text-[#27382f]">
                    Login required
                </h1>
                <p className="mt-3 text-sm text-[#77796f]">
                    Please login before continuing with your booking.
                </p>
                <Button
                    className="mt-6"
                    onClick={() => router.push(`/login?next=${encodeURIComponent(`/booking?${params.toString()}`)}`)}
                >
                    Login to continue
                </Button>
            </Container>
        );
    }

    if (!property || !room || !pricing) {
        return (
            <Container className="py-24 text-center">
                <h1 className="heading-font text-3xl text-[#27382f]">
                    Booking details unavailable
                </h1>
                <p className="mt-3 text-sm text-[#77796f]">
                    Please select a property, room and valid travel dates again.
                </p>
                <Button className="mt-6" onClick={() => router.push("/explore")}>
                    Explore stays
                </Button>
            </Container>
        );
    }

    const handleApplyCoupon = () => {
        const normalized = coupon.trim().toUpperCase();
        const offer = offerService.getAll().find(
            (item) =>
                item.code === normalized &&
                item.active &&
                item.validFrom <= new Date().toISOString().slice(0, 10) &&
                item.validUntil >= new Date().toISOString().slice(0, 10)
        );

        if (!offer) {
            setAppliedCoupon("");
            toast.error("This offer code is not valid.");
            return;
        }

        if (pricing.subtotal < offer.minimumBookingAmount) {
            setAppliedCoupon("");
            toast.error(
                `Minimum booking amount is ${formatCurrency(offer.minimumBookingAmount)}.`
            );
            return;
        }

        setAppliedCoupon(normalized);
        toast.success("Offer applied successfully.");
    };

    return (
        <div className="section-padding bg-[#faf9f6]">
            <Container className="max-w-6xl">
                <div className="mb-10">
                    <span className="text-xs uppercase tracking-[3px] text-[#bd9a68]">
                        Secure your stay
                    </span>
                    <h1 className="heading-font mt-3 text-4xl font-semibold text-[#27382f]">
                        Complete your booking
                    </h1>
                    <p className="mt-3 text-sm text-[#77796f]">
                        Review your details and confirm your demo reservation.
                    </p>
                </div>

                <Formik
                    enableReinitialize
                    initialValues={{
                        guestName: user.name,
                        guestEmail: user.email,
                        guestPhone: user.phone,
                        paymentMethod: "demo-online",
                    }}
                    validationSchema={schema}
                    onSubmit={async (values, helpers) => {
                        setSubmitting(true);

                        try {
                            const booking = bookingService.create({
                                propertyId,
                                roomTypeId: roomId,
                                checkIn,
                                checkOut,
                                adults,
                                children,
                                rooms,
                                guestName: values.guestName,
                                guestEmail: values.guestEmail,
                                guestPhone: values.guestPhone,
                                subtotal: pricing.subtotal,
                                taxes: tax,
                                discount,
                                totalAmount: total,
                                paymentMethod: values.paymentMethod as
                                    | "demo-online"
                                    | "pay-at-property",
                            });

                            toast.success("Your demo booking is confirmed.");
                            router.push(`/booking/confirmation/${booking.bookingReference}`);
                        } catch (error) {
                            toast.error(
                                error instanceof Error
                                    ? error.message
                                    : "Unable to complete booking."
                            );
                        } finally {
                            setSubmitting(false);
                            helpers.setSubmitting(false);
                        }
                    }}
                >
                    {({ values, setFieldValue }) => (
                        <Form className="grid gap-8 lg:grid-cols-[1fr_390px]">
                            <div className="space-y-7">
                                <section className="rounded-2xl border border-[#eae6df] bg-white p-6">
                                    <h2 className="flex items-center gap-2 text-xl font-semibold text-[#27382f]">
                                        <Hotel size={19} /> Guest information
                                    </h2>

                                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                                        <label className="text-sm font-medium text-[#27382f]">
                                            Full name
                                            <Field name="guestName" className={fieldClass} />
                                            <ErrorMessage name="guestName" component="p" className="mt-1 text-xs text-red-600" />
                                        </label>

                                        <label className="text-sm font-medium text-[#27382f]">
                                            Email address
                                            <Field name="guestEmail" type="email" className={fieldClass} />
                                            <ErrorMessage name="guestEmail" component="p" className="mt-1 text-xs text-red-600" />
                                        </label>

                                        <label className="text-sm font-medium text-[#27382f] sm:col-span-2">
                                            Phone number
                                            <Field name="guestPhone" className={fieldClass} />
                                            <ErrorMessage name="guestPhone" component="p" className="mt-1 text-xs text-red-600" />
                                        </label>
                                    </div>
                                </section>

                                <section className="rounded-2xl border border-[#eae6df] bg-white p-6">
                                    <h2 className="flex items-center gap-2 text-xl font-semibold text-[#27382f]">
                                        <CreditCard size={19} /> Payment method
                                    </h2>

                                    <div className="mt-6 space-y-3">
                                        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#e6e1d8] p-4">
                                            <input
                                                type="radio"
                                                checked={values.paymentMethod === "demo-online"}
                                                onChange={() => setFieldValue("paymentMethod", "demo-online")}
                                                className="mt-1 accent-[#27382f]"
                                            />
                                            <span>
                                                <span className="block text-sm font-semibold text-[#27382f]">
                                                    Demo online payment
                                                </span>
                                                <span className="mt-1 block text-xs text-[#77796f]">
                                                    Simulate a successful online payment. No money is charged.
                                                </span>
                                            </span>
                                        </label>

                                        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#e6e1d8] p-4">
                                            <input
                                                type="radio"
                                                checked={values.paymentMethod === "pay-at-property"}
                                                onChange={() => setFieldValue("paymentMethod", "pay-at-property")}
                                                className="mt-1 accent-[#27382f]"
                                            />
                                            <span>
                                                <span className="block text-sm font-semibold text-[#27382f]">
                                                    Pay at property
                                                </span>
                                                <span className="mt-1 block text-xs text-[#77796f]">
                                                    Record the demo reservation with payment pending.
                                                </span>
                                            </span>
                                        </label>
                                    </div>
                                </section>

                                <div className="flex items-start gap-3 rounded-xl bg-[#f0eee7] p-4 text-xs leading-6 text-[#6d7067]">
                                    <ShieldCheck size={18} className="mt-1 shrink-0 text-[#bd9a68]" />
                                    This is a frontend-only demo. No real payment is collected
                                    and no live hotel reservation is made.
                                </div>

                                <Button
                                    type="submit"
                                    loading={submitting}
                                    className="w-full"
                                >
                                    Confirm booking · {formatCurrency(total)}
                                </Button>
                            </div>

                            <aside className="h-fit rounded-2xl border border-[#eae6df] bg-white p-6 lg:sticky lg:top-28">
                                <h2 className="text-xl font-semibold text-[#27382f]">
                                    Booking summary
                                </h2>

                                <p className="mt-5 text-lg font-semibold text-[#27382f]">
                                    {property.name}
                                </p>
                                <p className="mt-1 text-xs text-[#77796f]">
                                    {property.location}
                                </p>

                                <div className="mt-5 space-y-3 border-y border-[#eeeae3] py-5 text-sm">
                                    <div className="flex justify-between gap-3">
                                        <span className="text-[#77796f]">Room</span>
                                        <span className="text-right font-medium text-[#27382f]">{room.name}</span>
                                    </div>
                                    <div className="flex justify-between gap-3">
                                        <span className="text-[#77796f]">Check-in</span>
                                        <span className="font-medium text-[#27382f]">{checkIn}</span>
                                    </div>
                                    <div className="flex justify-between gap-3">
                                        <span className="text-[#77796f]">Check-out</span>
                                        <span className="font-medium text-[#27382f]">{checkOut}</span>
                                    </div>
                                    <div className="flex justify-between gap-3">
                                        <span className="text-[#77796f]">Guests</span>
                                        <span className="font-medium text-[#27382f]">{adults} adults, {children} children</span>
                                    </div>
                                    <div className="flex justify-between gap-3">
                                        <span className="text-[#77796f]">Rooms / nights</span>
                                        <span className="font-medium text-[#27382f]">{rooms} / {pricing.nights}</span>
                                    </div>
                                </div>

                                <div className="mt-5">
                                    <label className="text-sm font-medium text-[#27382f]">
                                        Offer code
                                        <div className="mt-2 flex gap-2">
                                            <input
                                                value={coupon}
                                                onChange={(event) => setCoupon(event.target.value)}
                                                placeholder="Enter code"
                                                className="min-w-0 flex-1 rounded-lg border border-[#e6e1d8] px-3 py-2.5 text-sm uppercase outline-none focus:border-[#bd9a68]"
                                            />
                                            <button
                                                type="button"
                                                onClick={handleApplyCoupon}
                                                className="rounded-lg bg-[#27382f] px-4 text-xs font-semibold text-white"
                                            >
                                                Apply
                                            </button>
                                        </div>
                                    </label>
                                    {appliedCoupon && (
                                        <p className="mt-2 flex items-center gap-1 text-xs text-green-700">
                                            <Check size={13} /> {appliedCoupon} applied
                                        </p>
                                    )}
                                </div>

                                <div className="mt-6 space-y-3 border-t border-[#eeeae3] pt-5 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-[#77796f]">Room subtotal</span>
                                        <span>{formatCurrency(pricing.subtotal)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[#77796f]">Discount</span>
                                        <span className="text-green-700">- {formatCurrency(discount)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[#77796f]">Demo taxes (12%)</span>
                                        <span>{formatCurrency(tax)}</span>
                                    </div>
                                    <div className="flex justify-between border-t border-[#eeeae3] pt-4 text-lg font-semibold text-[#27382f]">
                                        <span>Total</span>
                                        <span>{formatCurrency(total)}</span>
                                    </div>
                                </div>
                            </aside>
                        </Form>
                    )}
                </Formik>
            </Container>
        </div>
    );
}

export default function BookingPage() {
    return (
        <Suspense fallback={<PageLoader />}>
            <BookingContent />
        </Suspense>
    );
}
