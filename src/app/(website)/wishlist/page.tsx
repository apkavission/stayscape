
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import PropertyGrid from "@/components/property/PropertyGrid";
import { propertyService } from "@/services/property.service";
import { wishlistService } from "@/services/wishlist.service";
import { authService } from "@/services/auth.service";
import Button from "@/components/common/Button";
import { Heart } from "lucide-react";

export default function WishlistPage() {
    const router = useRouter();
    const [items, setItems] = useState<string[]>([]);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        if (!authService.isAuthenticated()) {
            setReady(true);
            return;
        }

        setItems(wishlistService.getAll());
        setReady(true);
    }, []);

    const properties = propertyService
        .getAll()
        .filter((property) => items.includes(property.id));

    if (!ready) {
        return <div className="min-h-[50vh]" />;
    }

    if (!authService.isAuthenticated()) {
        return (
            <Container className="py-24 text-center">
                <Heart size={40} className="mx-auto text-[#bd9a68]" />
                <h1 className="heading-font mt-5 text-3xl text-[#27382f]">
                    Your wishlist is waiting
                </h1>
                <p className="mt-3 text-sm text-[#77796f]">
                    Login to save your favourite stays and find them later.
                </p>
                <Button onClick={() => router.push("/login")} className="mt-6">
                    Login to continue
                </Button>
            </Container>
        );
    }

    return (
        <div className="section-padding">
            <Container>
                <SectionHeading
                    eyebrow="Your saved places"
                    title="My wishlist"
                    description="All the stays you have saved in one place."
                />
                <div className="mt-10">
                    <PropertyGrid properties={properties} />
                </div>
            </Container>
        </div>
    );
}
