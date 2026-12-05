
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
    Hotel,
    CalendarCheck,
    Users,
    IndianRupee,
    ArrowRight,
    MessageSquare,
} from "lucide-react";

import { propertyService } from "@/services/property.service";
import { bookingService } from "@/services/booking.service";
import { authService } from "@/services/auth.service";
import { enquiryService } from "@/services/enquiry.service";
import { formatCurrency } from "@/lib/utils";

export default function AdminDashboardPage() {
    const [data, setData] = useState({
        properties: 0,
        bookings: 0,
        customers: 0,
        revenue: 0,
        enquiries: 0,
    });

    const [adminName, setAdminName] = useState("");

    useEffect(() => {
        const bookings = bookingService.getAll();

        setData({
            properties: propertyService.getAllForAdmin().length,
            bookings: bookings.length,
            customers: authService.getAllCustomers().length,
            revenue: bookings
                .filter((booking) => booking.paymentStatus === "paid")
                .reduce((sum, booking) => sum + booking.totalAmount, 0),
            enquiries: enquiryService.getAll().length,
        });

        setAdminName(authService.getCurrentUser()?.name ?? "Administrator");
    }, []);

    const cards = [
        { title: "Properties", value: data.properties, icon: Hotel, href: "/admin/properties" },
        { title: "Bookings", value: data.bookings, icon: CalendarCheck, href: "/admin/bookings" },
        { title: "Customers", value: data.customers, icon: Users, href: "/admin/customers" },
        { title: "Paid demo revenue", value: formatCurrency(data.revenue), icon: IndianRupee, href: "/admin/bookings" },
        { title: "Enquiries", value: data.enquiries, icon: MessageSquare, href: "/admin/enquiries" },
    ];

    return (
        <div>
            <span className="text-xs font-semibold uppercase tracking-[3px] text-[#bd9a68]">
                Administration
            </span>
            <h1 className="heading-font mt-2 text-3xl font-semibold text-[#27382f]">
                Welcome, {adminName}
            </h1>
            <p className="mt-3 text-sm text-[#77796f]">
                Here is your demo platform overview.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => (
                    <Link
                        href={card.href}
                        key={card.title}
                        className="rounded-2xl border border-[#eae6df] bg-white p-5 transition hover:shadow-md"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-sm text-[#77796f]">{card.title}</span>
                            <card.icon size={20} className="text-[#bd9a68]" />
                        </div>
                        <p className="mt-5 text-2xl font-semibold text-[#27382f]">
                            {card.value}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#bd9a68]">
                            Manage <ArrowRight size={14} />
                        </span>
                    </Link>
                ))}
            </div>

            <div className="mt-8 rounded-2xl border border-[#eae6df] bg-white p-6">
                <h2 className="text-lg font-semibold text-[#27382f]">
                    Quick actions
                </h2>
                <div className="mt-5 flex flex-wrap gap-3">
                    <Link href="/admin/properties/new" className="btn-primary">
                        Add property
                    </Link>
                    <Link href="/admin/bookings" className="btn-primary">
                        Manage bookings
                    </Link>
                    <Link href="/admin/offers" className="btn-primary">
                        Manage offers
                    </Link>
                </div>
            </div>
        </div>
    );
}
