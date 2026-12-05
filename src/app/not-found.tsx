
import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
    return (
        <main className="flex min-h-screen items-center justify-center px-5">
            <div className="max-w-lg text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#bd9a68]">
                    Error 404
                </p>

                <h1 className="heading-font mt-5 text-6xl text-[#27382f] sm:text-7xl">
                    Lost your way?
                </h1>

                <p className="mt-5 text-sm leading-7 text-[#777b73]">
                    The page you are looking for does not exist or may have been moved.
                    Let us help you find your perfect stay.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    <Link
                        href="/"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#27382f] px-6 text-sm font-medium text-white"
                    >
                        <Home size={17} />
                        Go Home
                    </Link>

                    <Link
                        href="/explore"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#27382f] px-6 text-sm font-medium text-[#27382f]"
                    >
                        <Search size={17} />
                        Explore Stays
                    </Link>
                </div>
            </div>
        </main>
    );
}
