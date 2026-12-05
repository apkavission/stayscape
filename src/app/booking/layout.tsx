
import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function BookingLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <>
            <Header />
            <main className="min-h-[65vh]">{children}</main>
            <Footer />
        </>
    );
}
