
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { CalendarDays, MapPin, Printer, XCircle } from "lucide-react";

import { bookingService } from "@/services/booking.service";
import type { Booking } from "@/types/booking.types";
import { formatCurrency } from "@/lib/utils";
import ConfirmModal from "@/components/modals/ConfirmModal";
import Button from "@/components/common/Button";

export default function BookingDetailPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();
    const [booking, setBooking] = useState<Booking | null>(null);
    const [cancelOpen, setCancelOpen] = useState(false);
    const [cancelLoading, setCancelLoading] = useState(false);

    useEffect(() => {
        setBooking(bookingService.getById(params.id) ?? null);
    }, [params.id]);

    const handleCancel = () => {
        setCancelLoading(true);

        try {
            const updated = bookingService.cancel(params.id);
            setBooking(updated);
            setCancelOpen(false);
            toast.success("Booking cancelled.");
        } catch (error) {
            toast.error(error instanceof Error ? error.message : "Unable to cancel booking.");
        } finally {
            setCancelLoading(false);
        }
    };

    if (!booking) {
        return (
            <div className="rounded-2xl border border-[#eae6df] bg-white p-10 text-center">
                <h2 className="font-semibold text-[#27382f]">Booking not found</h2>
                <Button className="mt-5" onClick={() => router.push("/dashboard/bookings")}>
                    Back to bookings
                </Button>
            </div>
        );
    }

    const canCancel = !["cancelled", "completed", "checked_out", "rejected"].includes(
        booking.bookingStatus
    );

    return (
        <div>
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="heading-font text-2xl font-semibold text-[#27382f]">
                        Booking details
                    </h2>
                    <p className="mt-2 font-mono text-xs text-[#77796f]">
                        {booking.bookingReference}
                    </p>
                </div>
                <span className="rounded-full bg-[#f2f0e9] px-4 py-2 text-xs font-semibold capitalize text-[#27382f]">
                    {booking.bookingStatus.replace("_", " ")}
                </span>
            </div>

            <div className="mt-7 rounded-2xl border border-[#eae6df] bg-white p-6">
                <h3 className="text-xl font-semibold text-[#27382f]">
                    {booking.propertyName}
                </h3>
                <p className="mt-2 text-sm text-[#77796f]">{booking.roomName}</p>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <div className="flex gap-3">
                        <CalendarDays className="text-[#bd9a68]" />
                        <div>
                            <p className="text-xs text-[#77796f]">Stay dates</p>
                            <p className="mt-1 text-sm font-medium text-[#27382f]">
                                {booking.checkIn} — {booking.checkOut}
                            </p>
                            <p className="mt-1 text-xs text-[#77796f]">{booking.nights} nights</p>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        <MapPin className="text-[#bd9a68]" />
                        <div>
                            <p className="text-xs text-[#77796f]">Guest</p>
                            <p className="mt-1 text-sm font-medium text-[#27382f]">{booking.guestName}</p>
                            <p className="mt-1 text-xs text-[#77796f]">{booking.guestEmail}</p>
                        </div>
                    </div>
                </div>

                <div className="mt-8 border-t border-[#eeeae3] pt-6">
                    <h4 className="font-semibold text-[#27382f]">Payment summary</h4>
                    <div className="mt-4 space-y-3 text-sm">
                        <div className="flex justify-between">
                            <span className="text-[#77796f]">Subtotal</span>
                            <span>{formatCurrency(booking.subtotal)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[#77796f]">Discount</span>
                            <span>- {formatCurrency(booking.discount)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[#77796f]">Taxes</span>
                            <span>{formatCurrency(booking.taxes)}</span>
                        </div>
                        <div className="flex justify-between border-t border-[#eeeae3] pt-4 text-lg font-semibold text-[#27382f]">
                            <span>Total</span>
                            <span>{formatCurrency(booking.totalAmount)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-[#77796f]">Payment status</span>
                            <span className="capitalize">{booking.paymentStatus.replace("_", " ")}</span>
                        </div>
                    </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                    <Button variant="outline" onClick={() => window.print()}>
                        <Printer size={16} /> Print
                    </Button>
                    {canCancel && (
                        <Button color="danger" variant="outline" onClick={() => setCancelOpen(true)}>
                            <XCircle size={16} /> Cancel booking
                        </Button>
                    )}
                </div>
            </div>

            <ConfirmModal
                open={cancelOpen}
                title="Cancel this booking?"
                description="This will mark your demo booking as cancelled. This action cannot be undone."
                confirmText="Yes, cancel booking"
                cancelText="Keep booking"
                variant="danger"
                loading={cancelLoading}
                onConfirm={handleCancel}
                onClose={() => setCancelOpen(false)}
            />
        </div>
    );
}
