
"use client";

import { authService } from "@/services/auth.service";

const WISHLIST_KEY = "hospitality_demo_wishlists";

type WishlistStore = Record<string, string[]>;

const isBrowser = () => typeof window !== "undefined";

const readStore = (): WishlistStore => {
    if (!isBrowser()) return {};

    try {
        const stored = localStorage.getItem(WISHLIST_KEY);
        return stored ? (JSON.parse(stored) as WishlistStore) : {};
    } catch {
        return {};
    }
};

const saveStore = (store: WishlistStore) => {
    if (!isBrowser()) return;
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(store));
};

const getUserId = () => {
    const user = authService.getCurrentUser();

    if (!user) {
        throw new Error("Please login to use your wishlist.");
    }

    return user.id;
};

export const wishlistService = {
    getAll(): string[] {
        if (!isBrowser()) return [];

        const user = authService.getCurrentUser();
        if (!user) return [];

        return readStore()[user.id] ?? [];
    },

    isSaved(propertyId: string): boolean {
        return this.getAll().includes(propertyId);
    },

    add(propertyId: string): string[] {
        const userId = getUserId();
        const store = readStore();
        const current = store[userId] ?? [];

        if (!current.includes(propertyId)) {
            store[userId] = [...current, propertyId];
            saveStore(store);
        }

        return store[userId];
    },

    remove(propertyId: string): string[] {
        const userId = getUserId();
        const store = readStore();

        store[userId] = (store[userId] ?? []).filter(
            (id) => id !== propertyId
        );

        saveStore(store);
        return store[userId];
    },

    toggle(propertyId: string): {
        saved: boolean;
        items: string[];
    } {
        if (this.isSaved(propertyId)) {
            return {
                saved: false,
                items: this.remove(propertyId),
            };
        }

        return {
            saved: true,
            items: this.add(propertyId),
        };
    },

    clear(): void {
        const userId = getUserId();
        const store = readStore();

        store[userId] = [];
        saveStore(store);
    },
};
