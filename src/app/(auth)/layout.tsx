
import type { ReactNode } from "react";
import Link from "next/link";

export default function AuthLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-[#faf9f6]">
            <header className="border-b border-[#eae6df] bg-white">
                <div className="container-custom flex h-20 items-center justify-between">
                    <Link href="/" className="heading-font text-2xl font-semibold text-[#27382f]">
                        Stay<span className="text-[#bd9a68]">scape.</span>
                    </Link>
                    <Link href="/" className="text-sm text-[#77796f] hover:text-[#27382f]">
                        Back to website
                    </Link>
                </div>
            </header>
            <main>{children}</main>
        </div>
    );
}
