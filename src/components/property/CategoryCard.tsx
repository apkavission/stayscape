
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface CategoryCardProps {
    title: string;
    description: string;
    image: string;
    href: string;
    count: number;
}

export default function CategoryCard({
    title,
    description,
    image,
    href,
    count,
}: CategoryCardProps) {
    return (
        <Link
            href={href}
            className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-[#e9e5dc]"
        >
            <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover transition duration-700 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <span className="text-xs text-white/75">
                    {count} curated stays
                </span>
                <h3 className="heading-font mt-2 text-2xl font-semibold">
                    {title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-white/75">
                    {description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold">
                    Explore collection
                    <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
            </div>
        </Link>
    );
}
