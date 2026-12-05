
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Hotel,
    BedDouble,
    CalendarCheck,
    Users,
    Tag,
    Star,
    MessageSquare,
    FileText,
    Settings,
    Boxes,
    IndianRupee,
    Sparkles,
} from "lucide-react";

const links = [
    { label: "Overview", href: "/admin/dashboard", icon: LayoutDashboard },
    { label: "Properties", href: "/admin/properties", icon: Hotel },
    { label: "Rooms", href: "/admin/rooms", icon: BedDouble },
    { label: "Amenities", href: "/admin/amenities", icon: Sparkles },
    { label: "Inventory", href: "/admin/inventory", icon: Boxes },
    { label: "Pricing", href: "/admin/pricing", icon: IndianRupee },
    { label: "Bookings", href: "/admin/bookings", icon: CalendarCheck },
    { label: "Customers", href: "/admin/customers", icon: Users },
    { label: "Offers", href: "/admin/offers", icon: Tag },
    { label: "Reviews", href: "/admin/reviews", icon: Star },
    { label: "Website Content", href: "/admin/content", icon: FileText },
    { label: "Enquiries", href: "/admin/enquiries", icon: MessageSquare },
    { label: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside className="rounded-2xl border border-[#eae6df] bg-white p-3">
            <p className="px-3 py-3 text-xs font-semibold uppercase tracking-[2px] text-[#bd9a68]">
                Administration
            </p>

            <nav className="space-y-1">
                {links.map((link) => {
                    const active =
                        pathname === link.href ||
                        (link.href !== "/admin/dashboard" &&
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
