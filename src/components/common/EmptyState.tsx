
import { ReactNode } from "react";
import { Inbox } from "lucide-react";

interface EmptyStateProps {
    title: string;
    description?: string;
    action?: ReactNode;
}

export default function EmptyState({
    title,
    description,
    action,
}: EmptyStateProps) {
    return (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#ded9cf] bg-white p-8 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#eee5d8]">
                <Inbox size={25} className="text-[#8d7654]" />
            </div>

            <h3 className="heading-font text-2xl text-[#27382f]">
                {title}
            </h3>

            {description && (
                <p className="mt-2 max-w-sm text-sm leading-6 text-[#777b73]">
                    {description}
                </p>
            )}

            {action && <div className="mt-6">{action}</div>}
        </div>
    );
}
