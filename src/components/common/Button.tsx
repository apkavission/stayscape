
import type { ButtonHTMLAttributes, ReactNode } from "react";


interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "secondary" | "outline" | "danger" | "ghost";
    loading?: boolean;
    fullWidth?: boolean;
}

export default function Button({
    children,
    variant = "primary",
    loading = false,
    fullWidth = false,
    className = "",
    disabled,
    ...props
}: ButtonProps) {
    const variants = {
        primary: "bg-[#27382f] text-white hover:bg-[#1e2c24]",
        secondary: "bg-[#eee5d8] text-[#27382f] hover:bg-[#e4d8c8]",
        outline:
            "border border-[#27382f] text-[#27382f] hover:bg-[#27382f] hover:text-white",
        danger: "bg-[#c94c4c] text-white hover:bg-[#a83e3e]",
        ghost: "text-[#27382f] hover:bg-[#f0eee8]",
    };

    return (
        <button
            {...props}
            disabled={disabled || loading}
            className={`
        inline-flex min-h-11 items-center justify-center gap-2
        rounded-xl px-5 py-2.5 text-sm font-medium
        transition-all duration-200
        focus-ring
        disabled:cursor-not-allowed disabled:opacity-50
        ${variants[variant]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
        >
            {loading ? (
                <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Processing...
                </>
            ) : (
                children
            )}
        </button>
    );
}
