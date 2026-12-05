
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
    Menu,
    X,
    Heart,
    UserRound,
    ChevronDown,
} from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { authService, type PublicUser } from "@/services/auth.service";
import { ROUTES } from "@/constants/routes";

const navigation = [
    { label: "Home", href: "/" },
    { label: "Explore Stays", href: "/explore" },
    { label: "Hotels", href: "/hotels" },
    { label: "Resorts", href: "/resorts" },
    { label: "Villas", href: "/villas" },
    { label: "Offers", href: "/offers" },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [user, setUser] = useState<PublicUser | null>(null);
    const [accountOpen, setAccountOpen] = useState(false);

    const pathname = usePathname();
    const router = useRouter();

    useEffect(() => {
        setUser(authService.getCurrentUser());
    }, [pathname]);

    const handleLogout = () => {
        authService.logout();
        setUser(null);
        setAccountOpen(false);
        setMenuOpen(false);
        router.push("/");
    };

    return (
        <header className="sticky top-0 z-50 border-b border-[#eae6df] bg-[#faf9f6]/95 backdrop-blur-md">
            <div className="container-custom">
                <div className="flex h-[76px] items-center justify-between gap-5">
                    <Link href="/" className="shrink-0">
                        <span className="heading-font text-2xl font-semibold tracking-tight text-[#27382f]">
                            Stay<span className="text-[#bd9a68]">scape.</span>
                        </span>
                        <span className="block text-[9px] uppercase tracking-[3px] text-[#817d74]">
                            Find your perfect stay
                        </span>
                    </Link>

                    <nav className="hidden items-center gap-6 lg:flex">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`text-[13px] font-medium transition-colors hover:text-[#bd9a68] ${pathname === item.href
                                        ? "text-[#bd9a68]"
                                        : "text-[#454940]"
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-3 lg:flex">
                        <Link
                            href="/dashboard/wishlist"
                            className="rounded-full p-2 text-[#27382f] transition hover:bg-[#efede7]"
                            aria-label="Wishlist"
                        >
                            <Heart size={19} />
                        </Link>

                        {user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setAccountOpen(!accountOpen)}
                                    className="flex items-center gap-2 rounded-full border border-[#e6e1d8] px-4 py-2 text-sm text-[#27382f] hover:bg-[#f1eee7]"
                                >
                                    <UserRound size={16} />
                                    <span className="max-w-[110px] truncate">{user.name}</span>
                                    <ChevronDown size={15} />
                                </button>

                                {accountOpen && (
                                    <div className="absolute right-0 top-12 w-52 rounded-xl border border-[#eae6df] bg-white p-2 shadow-xl">
                                        <Link
                                            href={user.role === "admin" ? "/admin/dashboard" : "/dashboard"}
                                            className="block rounded-lg px-3 py-2 text-sm hover:bg-[#f5f3ee]"
                                            onClick={() => setAccountOpen(false)}
                                        >
                                            Dashboard
                                        </Link>
                                        <button
                                            onClick={handleLogout}
                                            className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <>
                                <Link
                                    href={ROUTES.login}
                                    className="text-sm font-medium text-[#27382f] hover:text-[#bd9a68]"
                                >
                                    Login
                                </Link>
                                <Link
                                    href={ROUTES.signup}
                                    className="btn-primary !rounded-full !px-5 !py-2.5 text-sm"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>

                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="rounded-lg p-2 text-[#27382f] lg:hidden"
                        aria-label="Toggle navigation"
                    >
                        {menuOpen ? <X size={23} /> : <Menu size={23} />}
                    </button>
                </div>

                {menuOpen && (
                    <div className="border-t border-[#eae6df] py-4 lg:hidden">
                        <nav className="flex flex-col gap-1">
                            {navigation.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="rounded-lg px-3 py-3 text-sm font-medium text-[#27382f] hover:bg-[#f0ede6]"
                                >
                                    {item.label}
                                </Link>
                            ))}
                            <Link
                                href="/dashboard/wishlist"
                                onClick={() => setMenuOpen(false)}
                                className="rounded-lg px-3 py-3 text-sm font-medium text-[#27382f] hover:bg-[#f0ede6]"
                            >
                                My Wishlist
                            </Link>

                            {user ? (
                                <>
                                    <Link
                                        href={user.role === "admin" ? "/admin/dashboard" : "/dashboard"}
                                        onClick={() => setMenuOpen(false)}
                                        className="rounded-lg px-3 py-3 text-sm font-medium text-[#27382f] hover:bg-[#f0ede6]"
                                    >
                                        My Dashboard
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="px-3 py-3 text-left text-sm font-medium text-red-600"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <>
                                    <Link
                                        href={ROUTES.login}
                                        onClick={() => setMenuOpen(false)}
                                        className="rounded-lg px-3 py-3 text-sm font-medium text-[#27382f]"
                                    >
                                        Login
                                    </Link>
                                    <Link
                                        href={ROUTES.signup}
                                        onClick={() => setMenuOpen(false)}
                                        className="btn-primary mt-2 text-center"
                                    >
                                        Create Account
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                )}
            </div>
        </header>
    );
}
