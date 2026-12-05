
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    CalendarCheck,
    CalendarClock,
    History,
    Heart,
    UserRound,
    Settings,
    Bell,
} from "lucide-react";

const links = [
    { label: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { label: "All Bookings", href: "/dashboard/bookings", icon: CalendarCheck },
    { label: "Upcoming", href: "/dashboard/bookings/upcoming", icon: CalendarClock },
    { label: "Past Stays", href: "/dashboard/bookings/past", icon: History },
    { label: "Wishlist", href: "/dashboard/wishlist", icon: Heart },
    { label: "My Profile", href: "/dashboard/profile", icon: UserRound },
    { label: "Notifications", href: "/dashboard/notifications", icon: Bell },
    { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

export default function DashboardSidebar() {
    const pathname = usePathname();

    return (
        <aside className="rounded-2xl border border-[#eae6df] bg-white p-4">
            <h2 className="px-3 py-3 text-xs font-semibold uppercase tracking-[2px] text-[#bd9a68]">
                My Account
            </h2>

            <nav className="space-y-1">
                {links.map((link) => {
                    const active =
                        pathname === link.href ||
                        (link.href !== "/dashboard" &&
                            pathname.startsWith(`${link.href}/`));

                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${active
                                    ? "bg-[#27382f] font-semibold text-white"
                                    : "text-[#62675d] hover:bg-[#f2f0e9]"
                                }`}
                        >
                            <link.icon size={17} />
                            {link.label}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
