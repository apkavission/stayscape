
"use client";

import { DEMO_OFFERS, type Offer } from "@/data/offers";

const KEY = "hospitality_demo_offers";

const read = (): Offer[] => {
    if (typeof window === "undefined") return DEMO_OFFERS;

    try {
        const stored = localStorage.getItem(KEY);
        return stored ? JSON.parse(stored) as Offer[] : DEMO_OFFERS;
    } catch {
        return DEMO_OFFERS;
    }
};

const save = (items: Offer[]) => {
    localStorage.setItem(KEY, JSON.stringify(items));
};

export const offerService = {
    getAll(): Offer[] {
        return read();
    },

    create(input: Omit<Offer, "id">): Offer {
        const offer = {
            ...input,
            id: `offer-${Date.now()}`,
        };

        save([offer, ...read()]);
        return offer;
    },

    update(id: string, input: Partial<Offer>): Offer[] {
        const updated = read().map((offer) =>
            offer.id === id ? { ...offer, ...input } : offer
        );
        save(updated);
        return updated;
    },

    delete(id: string): Offer[] {
        const updated = read().filter((offer) => offer.id !== id);
        save(updated);
        return updated;
    },
};
