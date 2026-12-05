
"use client";

import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Trash2, Mail, Phone } from "lucide-react";

import {
    enquiryService,
    type ContactEnquiry,
} from "@/services/enquiry.service";
import ConfirmModal from "@/components/modals/ConfirmModal";

export default function AdminEnquiriesPage() {
    const [items, setItems] = useState<ContactEnquiry[]>([]);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    const refresh = () => setItems(enquiryService.getAll());

    useEffect(() => {
        refresh();
    }, []);

    const remove = () => {
        if (!deleteId) return;
        enquiryService.delete(deleteId);
        refresh();
        setDeleteId(null);
        toast.success("Enquiry deleted.");
    };

    const updateStatus = (
        id: string,
        status: ContactEnquiry["status"]
    ) => {
        enquiryService.updateStatus(id, status);
        refresh();
        toast.success("Enquiry status updated.");
    };

    return (
        <div>
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Contact enquiries
            </h1>
            <p className="mt-2 text-sm text-[#77796f]">
                Manage messages submitted through the website contact form.
            </p>

            <div className="mt-7 space-y-4">
                {items.map((item) => (
                    <article key={item.id} className="rounded-2xl border border-[#eae6df] bg-white p-6">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                                <h2 className="font-semibold text-[#27382f]">{item.subject}</h2>
                                <p className="mt-1 text-sm text-[#77796f]">
                                    {item.name} · {new Date(item.createdAt).toLocaleString()}
                                </p>
                            </div>

                            <button
                                onClick={() => setDeleteId(item.id)}
                                className="text-red-600"
                                aria-label="Delete enquiry"
                            >
                                <Trash2 size={17} />
                            </button>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#77796f]">
                            <span className="flex items-center gap-1">
                                <Mail size={14} /> {item.email}
                            </span>
                            <span className="flex items-center gap-1">
                                <Phone size={14} /> {item.phone}
                            </span>
                        </div>

                        <p className="mt-5 whitespace-pre-wrap text-sm leading-7 text-[#55594f]">
                            {item.message}
                        </p>

                        <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#eeeae3] pt-4">
                            <span className="text-xs text-[#77796f]">Status</span>
                            <select
                                value={item.status}
                                onChange={(event) =>
                                    updateStatus(item.id, event.target.value as ContactEnquiry["status"])
                                }
                                className="rounded-lg border border-[#e6e1d8] px-3 py-2 text-xs"
                            >
                                <option value="new">New</option>
                                <option value="in-progress">In progress</option>
                                <option value="resolved">Resolved</option>
                            </select>
                        </div>
                    </article>
                ))}

                {items.length === 0 && (
                    <div className="rounded-xl bg-white p-10 text-center text-sm text-[#77796f]">
                        No enquiries received yet.
                    </div>
                )}
            </div>

            <ConfirmModal
                open={Boolean(deleteId)}
                title="Delete enquiry?"
                description="This enquiry will be permanently removed from the local demo data."
                variant="danger"
                onConfirm={remove}
                onClose={() => setDeleteId(null)}
            />
        </div>
    );
}
