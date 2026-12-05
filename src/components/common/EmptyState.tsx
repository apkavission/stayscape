
import type { ReactNode } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

interface EmptyStateProps {
    icon?: ReactNode;
    title: string;
    description: string;
    actionLabel?: string;
    actionHref?: string;
    onAction?: () => void;
}

export default function EmptyState({
    icon,
    title,
    description,
    actionLabel,
    actionHref,
    onAction,
}: EmptyStateProps) {
    return (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#dedbd2] bg-white px-6 py-12 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#f2f0e9] text-[#bd9a68]">
                {icon ?? <Search size={28} />}
            </div>

            <h3 className="heading-font text-2xl font-semibold text-[#27382f]">
                {title}
            </h3>

            <p className="mt-3 max-w-md text-sm leading-7 text-[#77796f]">
                {description}
            </p>

            {actionLabel &&
                (actionHref ? (
                    <Link
                        href={actionHref}
                        className="mt-6 inline-flex rounded-full bg-[#27382f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3a5144]"
                    >
                        {actionLabel}
                    </Link>
                ) : onAction ? (
                    <button
                        type="button"
                        onClick={onAction}
                        className="mt-6 inline-flex rounded-full bg-[#27382f] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3a5144]"
                    >
                        {actionLabel}
                    </button>
                ) : null)}
        </div>
    );
}
