
import Link from "next/link";
import {
    Mail,
    MapPin,
    Phone,
    ArrowUpRight,
} from "lucide-react";

const footerLinks = {
    Explore: [
        { label: "All Stays", href: "/explore" },
        { label: "Hotels", href: "/hotels" },
        { label: "Resorts", href: "/resorts" },
        { label: "Villas", href: "/villas" },
        { label: "Holiday Homes", href: "/holiday-homes" },
    ],
    Company: [
        { label: "About Us", href: "/about" },
        { label: "Experiences", href: "/experiences" },
        { label: "Offers", href: "/offers" },
        { label: "Contact", href: "/contact" },
        { label: "FAQs", href: "/faq" },
    ],
    Legal: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms & Conditions", href: "/terms" },
        { label: "Cancellation Policy", href: "/cancellation-policy" },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-[#27382f] text-white">
            <div className="container-custom px-5 py-16 md:px-8 lg:py-20">
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
                    <div>
                        <Link href="/" className="inline-block">
                            <span className="heading-font text-3xl font-semibold">
                                Stay
                                <span className="text-[#bd9a68]">scape.</span>
                            </span>
                        </Link>

                        <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
                            Discover exceptional places to stay, meaningful experiences,
                            and memorable getaways. Your next beautiful escape starts here.
                        </p>

                        <div className="mt-7 flex items-center gap-3">
                            <a
                                href="https://www.instagram.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Instagram"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm font-semibold transition hover:border-[#bd9a68] hover:bg-[#bd9a68]"
                            >
                                IG
                            </a>

                            <a
                                href="https://www.facebook.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="Facebook"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm font-semibold transition hover:border-[#bd9a68] hover:bg-[#bd9a68]"
                            >
                                f
                            </a>

                            <a
                                href="https://www.youtube.com/"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="YouTube"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-sm font-semibold transition hover:border-[#bd9a68] hover:bg-[#bd9a68]"
                            >
                                YT
                            </a>
                        </div>
                    </div>

                    {Object.entries(footerLinks).map(([heading, links]) => (
                        <div key={heading}>
                            <h3 className="mb-6 text-xs font-semibold uppercase tracking-[2px] text-[#bd9a68]">
                                {heading}
                            </h3>

                            <ul className="space-y-4">
                                {links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/65 transition hover:text-white"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="my-12 h-px bg-white/15" />

                <div className="grid gap-8 md:grid-cols-2">
                    <div className="space-y-4">
                        <h3 className="text-xs font-semibold uppercase tracking-[2px] text-[#bd9a68]">
                            Get in touch
                        </h3>

                        <a
                            href="mailto:hello@example.com"
                            className="flex items-center gap-3 text-sm text-white/65 transition hover:text-white"
                        >
                            <Mail size={17} />
                            hello@example.com
                        </a>

                        <a
                            href="tel:+910000000000"
                            className="flex items-center gap-3 text-sm text-white/65 transition hover:text-white"
                        >
                            <Phone size={17} />
                            +91 00000 00000
                        </a>

                        <p className="flex items-center gap-3 text-sm text-white/65">
                            <MapPin size={17} />
                            India
                        </p>
                    </div>

                    <div className="md:text-right">
                        <Link
                            href="/explore"
                            className="inline-flex items-center gap-2 text-sm font-medium text-[#bd9a68] transition hover:text-white"
                        >
                            Discover your next stay
                            <ArrowUpRight size={17} />
                        </Link>

                        <p className="mt-4 text-sm leading-6 text-white/50">
                            Thoughtfully selected stays for journeys worth remembering.
                        </p>
                    </div>
                </div>

                <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-xs text-white/45 sm:flex-row">
                    <p>
                        © 2026 Stayscape. All rights reserved.
                    </p>
                    <p>Designed for memorable journeys.</p>
                </div>
            </div>
        </footer>
    );
}
