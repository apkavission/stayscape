
import type { ReactNode } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function WebsiteLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <>
            <Header />
            <main className="min-h-[60vh]">{children}</main>
            <Footer />
        </>
    );
}
