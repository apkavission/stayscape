
"use client";

import { useEffect, useState } from "react";
import { Star, Trash2 } from "lucide-react";
import { DEMO_REVIEWS, type PropertyReview } from "@/data/reviews";
import { toast } from "react-hot-toast";
import ConfirmModal from "@/components/modals/ConfirmModal";

const KEY = "hospitality_demo_reviews";

export default function AdminReviewsPage() {
    const [reviews, setReviews] = useState<PropertyReview[]>([]);
    const [deleteId, setDeleteId] = useState<string | null>(null);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(KEY);
            setReviews(saved ? JSON.parse(saved) : DEMO_REVIEWS);
        } catch {
            setReviews(DEMO_REVIEWS);
        }
    }, []);

    const remove = () => {
        if (!deleteId) return;

        const updated = reviews.filter((review) => review.id !== deleteId);
        localStorage.setItem(KEY, JSON.stringify(updated));
        setReviews(updated);
        setDeleteId(null);
        toast.success("Review removed.");
    };

    return (
        <div>
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Customer reviews
            </h1>
            <p className="mt-2 text-sm text-[#77796f]">
                Review and manage the demo feedback displayed on properties.
            </p>

            <div className="mt-7 space-y-4">
                {reviews.map((review) => (
                    <article key={review.id} className="rounded-2xl border border-[#eae6df] bg-white p-6">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <h2 className="font-semibold text-[#27382f]">{review.title}</h2>
                                <p className="mt-1 text-xs text-[#77796f]">
                                    {review.userName} · {review.date}
                                </p>
                            </div>
                            <button
                                onClick={() => setDeleteId(review.id)}
                                className="text-red-600"
                                aria-label="Delete review"
                            >
                                <Trash2 size={17} />
                            </button>
                        </div>

                        <div className="mt-3 flex items-center gap-1 text-[#bd9a68]">
                            {Array.from({ length: 5 }).map((_, index) => (
                                <Star
                                    key={index}
                                    size={15}
                                    className={index < review.rating ? "fill-current" : ""}
                                />
                            ))}
                        </div>

                        <p className="mt-4 text-sm leading-7 text-[#77796f]">
                            {review.comment}
                        </p>
                        <p className="mt-3 text-xs text-[#999]">
                            Property ID: {review.propertyId}
                        </p>
                    </article>
                ))}

                {reviews.length === 0 && (
                    <div className="rounded-xl bg-white p-10 text-center text-sm text-[#77796f]">
                        No reviews available.
                    </div>
                )}
            </div>

            <ConfirmModal
                open={Boolean(deleteId)}
                title="Remove this review?"
                description="This review will be removed from the local demo review list."
                variant="danger"
                onConfirm={remove}
                onClose={() => setDeleteId(null)}
            />
        </div>
    );
}
