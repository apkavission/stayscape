
"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    Check,
    ChevronLeft,
    ChevronRight,
    Heart,
    MapPin,
    Star,
    Users,
    Wifi,
    Waves,
    Car,
    Coffee,
    Dumbbell,
    Utensils,
    Sparkles,
    Snowflake,
    PawPrint,
    ShieldCheck,
    Trees,
    Plane,
    DoorOpen,
    Bell,
} from "lucide-react";
import { toast } from "react-hot-toast";
import type { ElementType } from "react";
import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import PropertyGrid from "@/components/property/PropertyGrid";
import { propertyService } from "@/services/property.service";
import { wishlistService } from "@/services/wishlist.service";
import { authService } from "@/services/auth.service";
import { formatCurrency } from "@/lib/utils";
import { DEMO_REVIEWS } from "@/data/reviews";
import { getAmenityById, getAmenityNames } from "@/data/amenities";

const amenityIcons: Record<string, ElementType> = {
    wifi: Wifi,
    pool: Waves,
    parking: Car,
    restaurant: Utensils,
    spa: Sparkles,
    gym: Dumbbell,
    breakfast: Coffee,
    ac: Snowflake,
    "pet-friendly": PawPrint,
    security: ShieldCheck,
    garden: Trees,
    "airport-transfer": Plane,
    balcony: DoorOpen,
    "room-service": Bell,
};

export default function PropertyDetailsPage() {
    const params = useParams<{ slug: string }>();
    const router = useRouter();
    const [saved, setSaved] = useState(false);
    const [activeImage, setActiveImage] = useState(0);
    const [selectedRoom, setSelectedRoom] = useState("");
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [adults, setAdults] = useState(2);
    const [children, setChildren] = useState(0);
    const [rooms, setRooms] = useState(1);

    const property = useMemo(
        () => propertyService.getBySlug(params.slug),
        [params.slug]
    );

    useEffect(() => {
        if (property && authService.isAuthenticated()) {
            setSaved(wishlistService.isSaved(property.id));
        }
        if (property?.roomTypes[0]) {
            setSelectedRoom(property.roomTypes[0].id);
        }
    }, [property]);

    if (!property) {
        return (
            <Container className="py-24 text-center">
                <h1 className="heading-font text-3xl text-[#27382f]">
                    Property not found
                </h1>
                <p className="mt-3 text-sm text-[#77796f]">
                    This property may have been removed or is no longer available.
                </p>
                <Link href="/explore" className="btn-primary mt-6 inline-flex">
                    Explore stays
                </Link>
            </Container>
        );
    }

    const selectedRoomType = property.roomTypes.find(
        (room) => room.id === selectedRoom
    );

    const handleWishlist = () => {
        if (!authService.isAuthenticated()) {
            toast.error("Please login to save this property.");
            router.push("/login");
            return;
        }

        const result = wishlistService.toggle(property.id);
        setSaved(result.saved);
        toast.success(result.saved ? "Added to wishlist" : "Removed from wishlist");
    };

    const handleBooking = () => {
        if (!selectedRoomType) {
            toast.error("Please select a room.");
            return;
        }

        if (!checkIn || !checkOut) {
            toast.error("Please select your check-in and check-out dates.");
            return;
        }

        if (checkOut <= checkIn) {
            toast.error("Check-out must be after check-in.");
            return;
        }

        const params = new URLSearchParams({
            property: property.id,
            room: selectedRoomType.id,
            checkIn,
            checkOut,
            adults: String(adults),
            children: String(children),
            rooms: String(rooms),
        });

        router.push(`/booking?${params.toString()}`);
    };

    const reviews = DEMO_REVIEWS.filter(
        (review) => review.propertyId === property.id
    );

    const similarProperties = propertyService
        .getAll()
        .filter(
            (item) =>
                item.id !== property.id &&
                item.category === property.category
        )
        .slice(0, 3);

    return (
        <div className="bg-[#faf9f6]">
            <Container className="py-8">
                <Link
                    href="/explore"
                    className="mb-6 inline-flex items-center gap-2 text-sm text-[#77796f] hover:text-[#27382f]"
                >
                    <ArrowLeft size={16} /> Back to stays
                </Link>

                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-widest text-[#bd9a68]">
                            {property.category.replace("-", " ")}
                            <span className="text-[#aaa]">•</span>
                            {property.city}
                        </div>
                        <h1 className="heading-font text-3xl font-semibold text-[#27382f] md:text-5xl">
                            {property.name}
                        </h1>
                        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-[#77796f]">
                            <span className="flex items-center gap-1">
                                <MapPin size={15} /> {property.location}, {property.country}
                            </span>
                            <span className="flex items-center gap-1">
                                <Star size={15} className="fill-[#bd9a68] text-[#bd9a68]" />
                                {property.rating.toFixed(1)} ({property.reviewCount} reviews)
                            </span>
                        </div>
                    </div>

                    <button
                        onClick={handleWishlist}
                        className="inline-flex items-center gap-2 self-start rounded-full border border-[#e6e1d8] px-5 py-3 text-sm font-medium text-[#27382f] hover:bg-white"
                    >
                        <Heart
                            size={17}
                            className={saved ? "fill-red-500 text-red-500" : ""}
                        />
                        {saved ? "Saved" : "Save property"}
                    </button>
                </div>

                <div className="mt-8 grid gap-3 md:grid-cols-[1.5fr_1fr_1fr]">
                    <button
                        onClick={() => setActiveImage(0)}
                        className="relative min-h-[300px] overflow-hidden rounded-2xl md:row-span-2"
                    >
                        <Image
                            src={property.images[0] ?? property.coverImage}
                            alt={property.name}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover transition hover:scale-105"
                        />
                    </button>

                    {property.images.slice(1, 5).map((image, index) => (
                        <button
                            key={image}
                            onClick={() => setActiveImage(index + 1)}
                            className="relative hidden min-h-[180px] overflow-hidden rounded-2xl md:block"
                        >
                            <Image
                                src={image}
                                alt={`${property.name} view ${index + 2}`}
                                fill
                                sizes="25vw"
                                className="object-cover transition hover:scale-105"
                            />
                        </button>
                    ))}
                </div>

                <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_370px]">
                    <div>
                        <section>
                            <h2 className="heading-font text-3xl font-semibold text-[#27382f]">
                                About this stay
                            </h2>
                            <p className="mt-5 max-w-3xl text-sm leading-8 text-[#666b61]">
                                {property.description}
                            </p>
                        </section>

                        <section className="mt-12">
                            <h2 className="heading-font text-3xl font-semibold text-[#27382f]">
                                Amenities and facilities
                            </h2>
                            <div className="mt-6 grid gap-5 sm:grid-cols-2">
                                {property.amenities.map((id) => {
                                    const amenity = getAmenityById(id);
                                    const Icon = amenityIcons[id] ?? Check;

                                    if (!amenity) return null;

                                    return (
                                        <div
                                            key={id}
                                            className="flex items-center gap-3 text-sm text-[#55594f]"
                                        >
                                            <Icon size={19} className="text-[#bd9a68]" />
                                            {amenity.name}
                                        </div>
                                    );
                                })}
                            </div>
                        </section>

                        <section className="mt-12">
                            <h2 className="heading-font text-3xl font-semibold text-[#27382f]">
                                Choose your room
                            </h2>

                            <div className="mt-6 space-y-5">
                                {property.roomTypes.map((room) => (
                                    <button
                                        key={room.id}
                                        onClick={() => setSelectedRoom(room.id)}
                                        className={`flex w-full flex-col gap-5 rounded-2xl border bg-white p-4 text-left transition sm:flex-row ${selectedRoom === room.id
                                            ? "border-[#27382f] ring-1 ring-[#27382f]"
                                            : "border-[#eae6df]"
                                            }`}
                                    >
                                        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl sm:w-44">
                                            <Image
                                                src={room.images[0] ?? property.coverImage}
                                                alt={room.name}
                                                fill
                                                sizes="180px"
                                                className="object-cover"
                                            />
                                        </div>

                                        <div className="flex flex-1 flex-col justify-between gap-3">
                                            <div>
                                                <h3 className="text-lg font-semibold text-[#27382f]">
                                                    {room.name}
                                                </h3>
                                                <p className="mt-2 text-sm leading-6 text-[#77796f]">
                                                    {room.description}
                                                </p>
                                                <p className="mt-3 flex items-center gap-2 text-xs text-[#77796f]">
                                                    <Users size={14} />
                                                    Up to {room.maxAdults} adults and {room.maxChildren} children
                                                </p>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <span className="text-lg font-semibold text-[#27382f]">
                                                    {formatCurrency(room.pricePerNight)}
                                                    <span className="text-xs font-normal text-[#77796f]">
                                                        {" "}/ night
                                                    </span>
                                                </span>
                                                <span className={`flex h-6 w-6 items-center justify-center rounded-full border ${selectedRoom === room.id
                                                    ? "border-[#27382f] bg-[#27382f] text-white"
                                                    : "border-[#ccc]"
                                                    }`}>
                                                    {selectedRoom === room.id && <Check size={14} />}
                                                </span>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </section>

                        <section className="mt-12">
                            <h2 className="heading-font text-3xl font-semibold text-[#27382f]">
                                Guest reviews
                            </h2>
                            <div className="mt-6 space-y-5">
                                {reviews.length ? reviews.map((review) => (
                                    <article
                                        key={review.id}
                                        className="rounded-2xl border border-[#eae6df] bg-white p-6"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <h3 className="font-semibold text-[#27382f]">
                                                    {review.title}
                                                </h3>
                                                <p className="mt-1 text-xs text-[#77796f]">
                                                    {review.userName} · {review.date}
                                                </p>
                                            </div>
                                            <span className="flex items-center gap-1 text-sm font-semibold">
                                                <Star size={14} className="fill-[#bd9a68] text-[#bd9a68]" />
                                                {review.rating}/5
                                            </span>
                                        </div>
                                        <p className="mt-4 text-sm leading-7 text-[#666b61]">
                                            {review.comment}
                                        </p>
                                        {review.verified && (
                                            <span className="mt-3 inline-flex items-center gap-1 text-xs text-green-700">
                                                <Check size={13} /> Verified stay
                                            </span>
                                        )}
                                    </article>
                                )) : (
                                    <p className="text-sm text-[#77796f]">
                                        No reviews available yet.
                                    </p>
                                )}
                            </div>
                        </section>
                    </div>

                    <aside className="h-fit rounded-2xl border border-[#eae6df] bg-white p-6 lg:sticky lg:top-28">
                        <p className="text-xs text-[#77796f]">Starting from</p>
                        <p className="mt-1 text-3xl font-semibold text-[#27382f]">
                            {formatCurrency(property.pricePerNight)}
                            <span className="text-sm font-normal text-[#77796f]"> / night</span>
                        </p>

                        <div className="mt-6 space-y-4">
                            <label className="block text-sm font-medium text-[#27382f]">
                                Check-in
                                <input
                                    type="date"
                                    min={new Date().toISOString().slice(0, 10)}
                                    value={checkIn}
                                    onChange={(event) => setCheckIn(event.target.value)}
                                    className="mt-2 w-full rounded-xl border border-[#e6e1d8] p-3 text-sm"
                                />
                            </label>

                            <label className="block text-sm font-medium text-[#27382f]">
                                Check-out
                                <input
                                    type="date"
                                    min={checkIn || new Date().toISOString().slice(0, 10)}
                                    value={checkOut}
                                    onChange={(event) => setCheckOut(event.target.value)}
                                    className="mt-2 w-full rounded-xl border border-[#e6e1d8] p-3 text-sm"
                                />
                            </label>

                            <div className="grid grid-cols-2 gap-3">
                                <label className="text-sm font-medium text-[#27382f]">
                                    Adults
                                    <select
                                        value={adults}
                                        onChange={(event) => setAdults(Number(event.target.value))}
                                        className="mt-2 w-full rounded-xl border border-[#e6e1d8] p-3 text-sm"
                                    >
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                                            <option key={n} value={n}>{n}</option>
                                        ))}
                                    </select>
                                </label>
                                <label className="text-sm font-medium text-[#27382f]">
                                    Children
                                    <select
                                        value={children}
                                        onChange={(event) => setChildren(Number(event.target.value))}
                                        className="mt-2 w-full rounded-xl border border-[#e6e1d8] p-3 text-sm"
                                    >
                                        {[0, 1, 2, 3, 4].map((n) => (
                                            <option key={n} value={n}>{n}</option>
                                        ))}
                                    </select>
                                </label>
                            </div>

                            <label className="block text-sm font-medium text-[#27382f]">
                                Rooms
                                <select
                                    value={rooms}
                                    onChange={(event) => setRooms(Number(event.target.value))}
                                    className="mt-2 w-full rounded-xl border border-[#e6e1d8] p-3 text-sm"
                                >
                                    {[1, 2, 3, 4, 5].map((n) => (
                                        <option key={n} value={n}>{n}</option>
                                    ))}
                                </select>
                            </label>
                        </div>

                        <Button onClick={handleBooking} className="mt-6 w-full">
                            Reserve your stay <ArrowRight size={16} />
                        </Button>

                        <p className="mt-4 text-center text-xs leading-5 text-[#888]">
                            You will review your booking details before confirming.
                        </p>
                    </aside>
                </div>

                {similarProperties.length > 0 && (
                    <section className="mt-20">
                        <h2 className="heading-font mb-8 text-3xl font-semibold text-[#27382f]">
                            You may also like
                        </h2>
                        <PropertyGrid properties={similarProperties} />
                    </section>
                )}
            </Container>
        </div>
    );
}
