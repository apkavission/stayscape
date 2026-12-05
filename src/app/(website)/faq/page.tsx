
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

const faqs = [
    {
        category: "Bookings",
        question: "How can I book a property?",
        answer: "Explore properties, open the property details page, select your room and travel dates, provide guest information and complete the demo booking flow.",
    },
    {
        category: "Bookings",
        question: "Can I book more than one room?",
        answer: "Yes. The property and booking forms allow you to select multiple rooms, subject to the demo availability shown.",
    },
    {
        category: "Bookings",
        question: "Where can I see my bookings?",
        answer: "After signing in, open your customer dashboard and select My Bookings to view your booking history and booking details.",
    },
    {
        category: "Payments",
        question: "Are online payments real?",
        answer: "No. This version uses a frontend-only demo payment flow. It does not process real payments or charge a bank account.",
    },
    {
        category: "Payments",
        question: "Can I use an offer code?",
        answer: "You can enter an active demo offer code during checkout. Eligible discounts are calculated from the local demo offer data.",
    },
    {
        category: "Cancellations",
        question: "Can I cancel a booking?",
        answer: "Eligible demo bookings can be cancelled from the customer dashboard. A confirmation step is shown before cancellation.",
    },
    {
        category: "Account",
        question: "How do I create an account?",
        answer: "Select Sign Up, complete the registration form and submit it. The demo account is saved in this browser's local storage.",
    },
    {
        category: "Account",
        question: "Can I save favourite properties?",
        answer: "Yes. Sign in and use the heart icon on a property card or property details page to add it to your wishlist.",
    },
];

export default function FAQPage() {
    const [active, setActive] = useState<number | null>(0);
    const categories = [...new Set(faqs.map((item) => item.category))];

    return (
        <div className="section-padding">
            <Container className="max-w-4xl">
                <SectionHeading
                    eyebrow="Help centre"
                    title="Frequently asked questions"
                    description="Find answers to common questions about browsing, bookings and demo payments."
                    centered
                />

                <div className="mt-12 space-y-10">
                    {categories.map((category) => (
                        <section key={category}>
                            <h2 className="heading-font mb-4 text-2xl font-semibold text-[#27382f]">
                                {category}
                            </h2>

                            <div className="space-y-3">
                                {faqs
                                    .map((faq, index) => ({ ...faq, index }))
                                    .filter((faq) => faq.category === category)
                                    .map((faq) => (
                                        <article
                                            key={faq.question}
                                            className="overflow-hidden rounded-xl border border-[#eae6df] bg-white"
                                        >
                                            <button
                                                onClick={() =>
                                                    setActive(active === faq.index ? null : faq.index)
                                                }
                                                className="flex w-full items-center justify-between gap-4 p-5 text-left"
                                            >
                                                <span className="font-medium text-[#27382f]">
                                                    {faq.question}
                                                </span>
                                                <ChevronDown
                                                    size={19}
                                                    className={`shrink-0 transition ${active === faq.index ? "rotate-180" : ""
                                                        }`}
                                                />
                                            </button>

                                            {active === faq.index && (
                                                <p className="border-t border-[#eeeae3] px-5 py-5 text-sm leading-7 text-[#77796f]">
                                                    {faq.answer}
                                                </p>
                                            )}
                                        </article>
                                    ))}
                            </div>
                        </section>
                    ))}
                </div>
            </Container>
        </div>
    );
}
