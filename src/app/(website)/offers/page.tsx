
"use client";

import { useEffect, useState } from "react";
import { Copy, Tag, CalendarDays } from "lucide-react";
import { toast } from "react-hot-toast";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import { offerService } from "@/services/offer.service";
import type { Offer } from "@/data/offers";
import { formatCurrency } from "@/lib/utils";

export default function OffersPage() {
    const [offers, setOffers] = useState<Offer[]>([]);
    const [copied, setCopied] = useState("");

    useEffect(() => {
        setOffers(offerService.getAll().filter((offer) => offer.active));
    }, []);

    const copyCode = async (code: string) => {
        try {
            await navigator.clipboard.writeText(code);
            setCopied(code);
            toast.success("Offer code copied.");
        } catch {
            toast.error("Unable to copy code.");
        }
    };

    return (
        <div className="section-padding">
            <Container>
                <SectionHeading
                    eyebrow="Special savings"
                    title="Offers made for your next escape"
                    description="Explore available offers and apply an eligible code during booking."
                    centered
                />

                <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {offers.map((offer) => (
                        <article
                            key={offer.id}
                            className="overflow-hidden rounded-2xl border border-[#eae6df] bg-white"
                        >
                            <div className="bg-[#27382f] p-7 text-white">
                                <Tag size={24} className="text-[#bd9a68]" />
                                <p className="mt-5 text-sm text-white/70">{offer.category}</p>
                                <h2 className="heading-font mt-2 text-3xl font-semibold">
                                    {offer.discountType === "percentage"
                                        ? `${offer.discountValue}% OFF`
                                        : `${formatCurrency(offer.discountValue)} OFF`}
                                </h2>
                                <p className="mt-2 text-sm text-white/75">{offer.title}</p>
                            </div>

                            <div className="p-6">
                                <p className="text-sm leading-7 text-[#77796f]">
                                    {offer.description}
                                </p>

                                <p className="mt-4 text-xs text-[#77796f]">
                                    Minimum booking: {formatCurrency(offer.minimumBookingAmount)}
                                </p>

                                <p className="mt-2 flex items-center gap-2 text-xs text-[#77796f]">
                                    <CalendarDays size={14} />
                                    Valid until {offer.validUntil}
                                </p>

                                <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-dashed border-[#bd9a68] bg-[#faf9f6] p-3">
                                    <span className="font-mono text-sm font-bold tracking-wider text-[#27382f]">
                                        {offer.code}
                                    </span>
                                    <button
                                        onClick={() => copyCode(offer.code)}
                                        className="flex items-center gap-1 text-xs font-semibold text-[#27382f]"
                                    >
                                        <Copy size={14} />
                                        {copied === offer.code ? "Copied" : "Copy"}
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                {offers.length === 0 && (
                    <p className="mt-10 text-center text-sm text-[#77796f]">
                        No active offers are available right now.
                    </p>
                )}
            </Container>
        </div>
    );
}
