"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Headset,
  Sparkles,
  BadgeCheck,
  Star,
  MapPin,
} from "lucide-react";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import PropertyGrid from "@/components/property/PropertyGrid";
import PropertySearch from "@/components/property/PropertySearch";
import CategoryCard from "@/components/property/CategoryCard";
import { propertyService } from "@/services/property.service";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { contentService, type WebsiteContent } from "@/services/content.service";

const categories = [
  {
    title: "Luxury Hotels",
    description: "Elegant city stays with thoughtful hospitality.",
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&q=85",
    href: "/hotels",
    count: 2,
  },
  {
    title: "Resorts",
    description: "Relax, recharge and enjoy extraordinary escapes.",
    image:
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000&q=85",
    href: "/resorts",
    count: 2,
  },
  {
    title: "Private Villas",
    description: "Space, privacy and unforgettable surroundings.",
    image:
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1000&q=85",
    href: "/villas",
    count: 1,
  },
  {
    title: "Holiday Homes",
    description: "Feel at home wherever your journey takes you.",
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000&q=85",
    href: "/holiday-homes",
    count: 1,
  },
];

const destinations = [
  {
    name: "Goa",
    subtitle: "Beachside escapes",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900&q=85",
  },
  {
    name: "Jaipur",
    subtitle: "Royal heritage",
    image:
      "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=900&q=85",
  },
  {
    name: "Manali",
    subtitle: "Mountain retreats",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=900&q=85",
  },
];

const benefits = [
  {
    icon: ShieldCheck,
    title: "Trusted Stays",
    description:
      "Discover carefully selected accommodation for a comfortable journey.",
  },
  {
    icon: Sparkles,
    title: "Curated Experiences",
    description:
      "Find stays that offer more than just a place to sleep.",
  },
  {
    icon: Headset,
    title: "Guest Support",
    description:
      "Get assistance whenever you need help with your booking.",
  },
  {
    icon: BadgeCheck,
    title: "Easy Booking",
    description:
      "Explore accommodation and manage your stay in one place.",
  },
];

export default function HomePage() {
  const featuredProperties = propertyService.getFeatured();

  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>(
    contentService.get()
  );

  useEffect(() => {
    setWebsiteContent(contentService.get());
  }, []);

  return (
    <>
      <Header />
      <section className="relative flex min-h-[680px] items-center overflow-hidden bg-[#27382f]">
        <Image
          src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=2000&q=90"
          alt="Beautiful luxury holiday retreat surrounded by nature"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#17241e]/85 via-[#17241e]/55 to-[#17241e]/20" />

        <Container className="relative z-10 py-24">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs uppercase tracking-[3px] text-white backdrop-blur-sm">
              <Sparkles size={14} />
              Discover extraordinary stays
            </span>

            <h1 className="heading-font mt-7 text-5xl font-semibold leading-[1.12] text-white md:text-7xl">
              {websiteContent.heroTitle}
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/80 md:text-lg">
               {websiteContent.heroSubtitle}
            </p>

            <div className="mt-10">
              <Link
                href="/explore"
                className="inline-flex items-center gap-3 rounded-full bg-[#bd9a68] px-7 py-4 text-sm font-semibold text-[#27382f] transition hover:bg-[#d1b282]"
              >
                Explore all stays
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

          <div className="mt-14">
            <PropertySearch />
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <SectionHeading
            eyebrow="Find your perfect stay"
            title="Explore by experience"
            description="Whether you are planning a relaxing break, a family holiday or a special escape, discover the stay that suits your journey."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard key={category.title} {...category} />
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-[#f2f0e9]">
        <Container>
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Handpicked for you"
              title="Featured places to stay"
              description="Explore selected stays that bring together comfort, location and memorable experiences."
            />

            <Link
              href="/explore"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#27382f] hover:text-[#bd9a68]"
            >
              View all stays
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-10">
            <PropertyGrid properties={featuredProperties} />
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <SectionHeading
            eyebrow="Places worth exploring"
            title="Discover popular destinations"
            description="Find inspiration for your next journey across some of India's most loved destinations."
            centered
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {destinations.map((destination) => (
              <Link
                href={`/search?destination=${encodeURIComponent(destination.name)}`}
                key={destination.name}
                className="group relative aspect-[5/4] overflow-hidden rounded-2xl bg-[#eae6df]"
              >
                <Image
                  src={destination.image}
                  alt={destination.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 text-white">
                  <span className="flex items-center gap-1 text-xs text-white/80">
                    <MapPin size={13} />
                    Explore destination
                  </span>
                  <h3 className="heading-font mt-2 text-3xl font-semibold">
                    {destination.name}
                  </h3>
                  <p className="mt-1 text-sm text-white/75">
                    {destination.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding bg-[#f2f0e9]">
        <Container>
          <SectionHeading
            eyebrow="Why choose us"
            title="A better way to discover stays"
            description="Thoughtful details and a simple booking experience help make every journey more enjoyable."
            centered
          />

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl bg-white p-7"
              >
                <div className="inline-flex rounded-xl bg-[#f2f0e9] p-3 text-[#bd9a68]">
                  <benefit.icon size={24} />
                </div>
                <h3 className="heading-font mt-5 text-xl font-semibold text-[#27382f]">
                  {benefit.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#77796f]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-[#27382f] px-7 py-16 text-center md:px-16">
            <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -bottom-40 -left-20 h-80 w-80 rounded-full border border-white/10" />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[3px] text-[#dfc49b]">
                <Star size={14} />
                Your journey awaits
              </span>

              <h2 className="heading-font mt-6 text-4xl font-semibold leading-tight text-white md:text-5xl">
                Find a place that feels like your own.
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/70 md:text-base">
                Start exploring beautiful destinations and discover
                accommodation for your next memorable getaway.
              </p>

              <Link
                href="/explore"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#bd9a68] px-7 py-4 text-sm font-semibold text-[#27382f] transition hover:bg-[#d1b282]"
              >
                Start exploring
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </Container>
      </section>
      <Footer />
    </>
  );
}
