
"use client";

export interface WebsiteContent {
    siteName: string;
    heroTitle: string;
    heroSubtitle: string;
    contactEmail: string;
    contactPhone: string;
    footerText: string;
    announcement: string;
}

const KEY = "hospitality_demo_website_content";

const defaults: WebsiteContent = {
    siteName: "StayScape",
    heroTitle: "Your next beautiful escape starts here.",
    heroSubtitle: "Discover places that turn every journey into a memorable experience.",
    contactEmail: "support@stayscape.example",
    contactPhone: "+91 90000 00000",
    footerText: "Discover beautiful places and meaningful experiences.",
    announcement: "",
};

export const contentService = {
    get(): WebsiteContent {
        if (typeof window === "undefined") return defaults;

        try {
            const stored = localStorage.getItem(KEY);
            return stored ? { ...defaults, ...JSON.parse(stored) } : defaults;
        } catch {
            return defaults;
        }
    },

    update(input: Partial<WebsiteContent>): WebsiteContent {
        const updated = { ...this.get(), ...input };
        localStorage.setItem(KEY, JSON.stringify(updated));
        return updated;
    },

    reset(): WebsiteContent {
        localStorage.removeItem(KEY);
        return defaults;
    },
};
