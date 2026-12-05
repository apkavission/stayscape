
"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckCircle2, CalendarDays, MapPin, Printer } from "lucide-react";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import { bookingService } from "@/services/booking.service";
import type { Booking } from "@/types/booking.types";
import { formatCurrency } from "@/lib/utils";

export default function BookingConfirmationPage() {
    const params = useParams<{ reference: string }>();
    const router = useRouter();
    const [booking, setBooking] = useState<Booking | null>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const result = bookingService.getByReference(params.reference);
        setBooking(result ?? null);
        setReady(true);
    }, [params.reference]);

    if (!ready) {
        return <div className="min-h-[60vh]" />;
    }

    if (!booking) {
        return (
            <Container className="py-24 text-center">
                <h1 className="heading-font text-3xl text-[#27382f]">
                    Booking not found
                </h1>
                <Button className="mt-6" onClick={() => router.push("/dashboard/bookings")}>
                    View bookings
                </Button>
            </Container>
        );
    }

    return (
        <div className="section-padding">
            <Container className="max-w-3xl">
                <div className="rounded-3xl border border-[#eae6df] bg-white p-7 text-center shadow-sm md:p-12">
                    <CheckCircle2 size={58} className="mx-auto text-green-600" />
                    <p className="mt-6 text-xs font-semibold uppercase tracking-[3px] text-[#bd9a68]">
                        Booking confirmation
                    </p>
                    <h1 className="heading-font mt-3 text-4xl font-semibold text-[#27382f]">
                        Your stay is reserved!
                    </h1>
                    <p className="mt-4 text-sm leading-7 text-[#77796f]">
                        Your demo booking has been created successfully. Keep the
                        booking reference below for your records.
                    </p>

                    <div className="mt-8 rounded-xl bg-[#f2f0e9] p-5">
                        <p className="text-xs text-[#77796f]">Booking reference</p>
                        <p className="mt-2 font-mono text-2xl font-bold tracking-wider text-[#27382f]">
                            {booking.bookingReference}
                        </p>
                    </div>

                    <div className="mt-8 space-y-4 text-left">
                        <div className="flex items-start gap-3">
                            <MapPin size={18} className="mt-1 text-[#bd9a68]" />
                            <div>
                                <p className="font-semibold text-[#27382f]">{booking.propertyName}</p>
                                <p className="mt-1 text-xs text-[#77796f]">{booking.roomName}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <CalendarDays size={18} className="mt-1 text-[#bd9a68]" />
                            <div>
                                <p className="font-semibold text-[#27382f]">
                                    {booking.checkIn} — {booking.checkOut}
                                </p>
                                <p className="mt-1 text-xs text-[#77796f]">
                                    {booking.nights} nights · {booking.rooms} rooms
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-[#eeeae3] pt-6 text-left">
                        <div>
                            <p className="text-xs text-[#77796f]">Total amount</p>
                            <p className="mt-1 text-2xl font-semibold text-[#27382f]">
                                {formatCurrency(booking.totalAmount)}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-xs text-[#77796f]">Payment status</p>
                            <p className="mt-1 text-sm font-semibold capitalize text-[#27382f]">
                                {booking.paymentStatus.replace("_", " ")}
                            </p>
                        </div>
                    </div>

                    <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                        <Button onClick={() => router.push("/dashboard/bookings")}>
                            My bookings
                        </Button>
                        <Button variant="outline" onClick={() => window.print()}>
                            <Printer size={16} /> Print confirmation
                        </Button>
                    </div>

                    <Link
                        href="/explore"
                        className="mt-6 inline-block text-sm font-semibold text-[#bd9a68]"
                    >
                        Continue exploring
                    </Link>
                </div>
            </Container>
        </div>
    );
}
