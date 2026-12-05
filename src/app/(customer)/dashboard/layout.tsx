
import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Container from "@/components/common/Container";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import CustomerGuard from "@/components/auth/CustomerGuard";

export default function CustomerDashboardLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <CustomerGuard>
            <Header />
            <div className="min-h-[70vh] bg-[#faf9f6] py-10">
                <Container>
                    <div className="mb-8">
                        <span className="text-xs font-semibold uppercase tracking-[3px] text-[#bd9a68]">
                            Guest account
                        </span>
                        <h1 className="heading-font mt-2 text-3xl font-semibold text-[#27382f]">
                            My Dashboard
                        </h1>
                    </div>

                    <div className="grid gap-7 lg:grid-cols-[250px_1fr]">
                        <DashboardSidebar />
                        <main className="min-w-0">{children}</main>
                    </div>
                </Container>
            </div>
            <Footer />
        </CustomerGuard>
    );
}
