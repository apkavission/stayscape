
"use client";

export interface ContactEnquiry {
    id: string;
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    status: "new" | "in-progress" | "resolved";
    createdAt: string;
}

const KEY = "hospitality_demo_enquiries";

export const enquiryService = {
    getAll(): ContactEnquiry[] {
        if (typeof window === "undefined") return [];

        try {
            return JSON.parse(localStorage.getItem(KEY) || "[]");
        } catch {
            return [];
        }
    },

    create(
        input: Omit<ContactEnquiry, "id" | "status" | "createdAt">
    ): ContactEnquiry {
        const enquiry: ContactEnquiry = {
            ...input,
            id: `enquiry-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            status: "new",
            createdAt: new Date().toISOString(),
        };

        const all = this.getAll();
        localStorage.setItem(KEY, JSON.stringify([enquiry, ...all]));

        return enquiry;
    },

    updateStatus(
        id: string,
        status: ContactEnquiry["status"]
    ): ContactEnquiry[] {
        const updated = this.getAll().map((item) =>
            item.id === id ? { ...item, status } : item
        );

        localStorage.setItem(KEY, JSON.stringify(updated));
        return updated;
    },

    delete(id: string): ContactEnquiry[] {
        const updated = this.getAll().filter((item) => item.id !== id);
        localStorage.setItem(KEY, JSON.stringify(updated));
        return updated;
    },
};
