
import Image from "next/image";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";

const experiences = [
    {
        title: "Mountain Escapes",
        text: "Slow down and reconnect with nature in peaceful mountain surroundings.",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&q=85",
    },
    {
        title: "Beach Holidays",
        text: "Enjoy coastal views, refreshing breezes and relaxed days by the sea.",
        image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=85",
    },
    {
        title: "Heritage Journeys",
        text: "Explore destinations rich in architecture, culture and local traditions.",
        image: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=1200&q=85",
    },
    {
        title: "Nature Retreats",
        text: "Find quiet spaces surrounded by greenery and beautiful landscapes.",
        image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1200&q=85",
    },
];

export default function ExperiencesPage() {
    return (
        <div className="section-padding">
            <Container>
                <SectionHeading
                    eyebrow="Travel your way"
                    title="Experiences worth remembering"
                    description="Every journey has a story. Discover the settings and stays that make yours special."
                    centered
                />

                <div className="mt-12 grid gap-7 md:grid-cols-2">
                    {experiences.map((experience) => (
                        <article
                            key={experience.title}
                            className="overflow-hidden rounded-2xl border border-[#eae6df] bg-white"
                        >
                            <div className="relative aspect-[16/9]">
                                <Image
                                    src={experience.image}
                                    alt={experience.title}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-cover"
                                />
                            </div>
                            <div className="p-7">
                                <h2 className="heading-font text-2xl font-semibold text-[#27382f]">
                                    {experience.title}
                                </h2>
                                <p className="mt-3 text-sm leading-7 text-[#77796f]">
                                    {experience.text}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </Container>
        </div>
    );
}
