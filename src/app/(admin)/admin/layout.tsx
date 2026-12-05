
"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

import AdminGuard from "@/components/auth/AdminGuard";
import AdminSidebar from "@/components/admin/AdminSidebar";
import Container from "@/components/common/Container";

export default function AdminLayout({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const isLogin = pathname === "/admin/login";

    if (isLogin) {
        return <>{children}</>;
    }

    return (
        <AdminGuard>
            <div className="min-h-screen bg-[#f6f5f1]">
                <header className="border-b border-[#eae6df] bg-white">
                    <Container className="flex h-20 items-center justify-between">
                        <Link href="/admin/dashboard">
                            <span className="heading-font text-2xl font-semibold text-[#27382f]">
                                Stay<span className="text-[#bd9a68]">scape.</span>
                            </span>
                            <p className="text-[10px] uppercase tracking-[2px] text-[#77796f]">
                                Administration panel
                            </p>
                        </Link>
                        <Link href="/" className="text-sm text-[#77796f] hover:text-[#27382f]">
                            View website
                        </Link>
                    </Container>
                </header>

                <Container className="py-8">
                    <div className="grid gap-7 lg:grid-cols-[250px_1fr]">
                        <AdminSidebar />
                        <main className="min-w-0">{children}</main>
                    </div>
                </Container>
            </div>
        </AdminGuard>
    );
}
