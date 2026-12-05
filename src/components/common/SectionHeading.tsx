
interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    description?: string;
    centered?: boolean;
}

export default function SectionHeading({
    eyebrow,
    title,
    description,
    centered = false,
}: SectionHeadingProps) {
    return (
        <div className={`mb-10 space-y-3 ${centered ? "text-center" : ""}`}>
            {eyebrow && (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#bd9a68]">
                    {eyebrow}
                </p>
            )}

            <h2 className="heading-font text-3xl leading-tight text-[#27382f] sm:text-4xl lg:text-5xl">
                {title}
            </h2>

            {description && (
                <p className="max-w-2xl text-sm leading-7 text-[#777b73]">
                    {description}
                </p>
            )}
        </div>
    );
}
