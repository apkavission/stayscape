
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, MapPin, Search, Users } from "lucide-react";
import { format } from "date-fns";
import { toast } from "react-hot-toast";

import Button from "@/components/common/Button";
import Container from "@/components/common/Container";

export default function PropertySearch() {
    const router = useRouter();

    const [destination, setDestination] = useState("");
    const [checkIn, setCheckIn] = useState("");
    const [checkOut, setCheckOut] = useState("");
    const [guests, setGuests] = useState(2);

    const today = format(new Date(), "yyyy-MM-dd");

    const handleSearch = () => {
        if (!destination.trim()) {
            toast.error("Please enter a destination");
            return;
        }

        if (checkIn && checkOut) {
            if (new Date(checkOut) <= new Date(checkIn)) {
                toast.error("Check-out must be after check-in");
                return;
            }
        }

        if (checkIn && new Date(checkIn) < new Date(today)) {
            toast.error("Please select a valid check-in date");
            return;
        }

        const params = new URLSearchParams();

        params.set("destination", destination.trim());

        if (checkIn) params.set("checkIn", checkIn);
        if (checkOut) params.set("checkOut", checkOut);

        params.set("guests", String(guests));

        router.push(`/search?${params.toString()}`);
    };

    return (
        <Container>
            <div className="grid gap-3 rounded-2xl bg-white p-4 shadow-2xl md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_0.8fr_auto] lg:items-end lg:gap-4 lg:p-5">
                <div>
                    <label
                        htmlFor="stay-destination"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#77796f]"
                    >
                        Destination
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-[#eae6df] px-3 py-3">
                        <MapPin size={19} className="shrink-0 text-[#bd9a68]" />

                        <input
                            id="stay-destination"
                            type="text"
                            value={destination}
                            onChange={(event) => setDestination(event.target.value)}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") handleSearch();
                            }}
                            placeholder="Where would you like to go?"
                            className="w-full bg-transparent text-sm text-[#27382f] outline-none placeholder:text-[#a4a49b]"
                        />
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="stay-checkin"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#77796f]"
                    >
                        Check-in
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-[#eae6df] px-3 py-3">
                        <CalendarDays size={19} className="shrink-0 text-[#bd9a68]" />

                        <input
                            id="stay-checkin"
                            type="date"
                            min={today}
                            value={checkIn}
                            onChange={(event) => setCheckIn(event.target.value)}
                            className="w-full min-w-0 bg-transparent text-sm text-[#27382f] outline-none"
                        />
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="stay-checkout"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#77796f]"
                    >
                        Check-out
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-[#eae6df] px-3 py-3">
                        <CalendarDays size={19} className="shrink-0 text-[#bd9a68]" />

                        <input
                            id="stay-checkout"
                            type="date"
                            min={checkIn || today}
                            value={checkOut}
                            onChange={(event) => setCheckOut(event.target.value)}
                            className="w-full min-w-0 bg-transparent text-sm text-[#27382f] outline-none"
                        />
                    </div>
                </div>

                <div>
                    <label
                        htmlFor="stay-guests"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#77796f]"
                    >
                        Guests
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-[#eae6df] px-3 py-3">
                        <Users size={19} className="shrink-0 text-[#bd9a68]" />

                        <select
                            id="stay-guests"
                            value={guests}
                            onChange={(event) => setGuests(Number(event.target.value))}
                            className="w-full bg-transparent text-sm text-[#27382f] outline-none"
                        >
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((count) => (
                                <option key={count} value={count}>
                                    {count} {count === 1 ? "Guest" : "Guests"}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <Button
                    type="button"
                    onClick={handleSearch}
                    className="h-[49px] w-full rounded-xl px-6 lg:w-auto"
                >
                    <Search size={17} className="mr-2" />
                    Search
                </Button>
            </div>
        </Container>
    );
}
