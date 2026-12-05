
import Image from "next/image";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

export default function AboutPage() {
    return (
        <div>
            <section className="bg-[#f2f0e9] py-20">
                <Container>
                    <SectionHeading
                        eyebrow="Our story"
                        title="Travel should feel extraordinary"
                        description="We believe the right place can turn an ordinary trip into a meaningful experience."
                        centered
                    />
                </Container>
            </section>

            <section className="section-padding">
                <Container className="grid items-center gap-12 md:grid-cols-2">
                    <div className="relative aspect-[5/4] overflow-hidden rounded-2xl">
                        <Image
                            src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1200&q=85"
                            alt="A peaceful holiday retreat"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>
                    <div>
                        <span className="text-xs font-semibold uppercase tracking-[3px] text-[#bd9a68]">
                            What we believe
                        </span>
                        <h2 className="heading-font mt-4 text-4xl font-semibold leading-tight text-[#27382f]">
                            More than a destination. A feeling.
                        </h2>
                        <p className="mt-6 text-sm leading-8 text-[#77796f]">
                            Finding the right accommodation should be simple and inspiring.
                            Our platform is designed to help travellers explore different
                            types of stays, compare their options and organise their trips
                            through a straightforward booking journey.
                        </p>
                        <p className="mt-4 text-sm leading-8 text-[#77796f]">
                            From city hotels to private villas and relaxing resorts, we aim
                            to bring a range of accommodation experiences together in one
                            convenient place.
                        </p>
                    </div>
                </Container>
            </section>

            <section className="section-padding bg-[#f2f0e9]">
                <Container>
                    <div className="grid gap-8 text-center md:grid-cols-3">
                        {[
                            ["Discover", "Explore accommodation across different destinations."],
                            ["Compare", "Review prices, amenities and room options."],
                            ["Experience", "Plan your stay with a simple booking journey."],
                        ].map(([title, text]) => (
                            <div key={title} className="rounded-2xl bg-white p-8">
                                <h3 className="heading-font text-2xl font-semibold text-[#27382f]">
                                    {title}
                                </h3>
                                <p className="mt-3 text-sm leading-7 text-[#77796f]">{text}</p>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </div>
    );
}
