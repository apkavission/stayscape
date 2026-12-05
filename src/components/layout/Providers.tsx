
"use client";

import { Toaster } from "react-hot-toast";

interface ProvidersProps {
    children: React.ReactNode;
}

export default function Providers({ children }: ProvidersProps) {
    return (
        <>
            {children}

            <Toaster
                position="top-right"
                reverseOrder={false}
                gutter={10}
                toastOptions={{
                    duration: 3500,
                    style: {
                        background: "#27382f",
                        color: "#ffffff",
                        borderRadius: "12px",
                        fontSize: "14px",
                        padding: "13px 16px",
                    },
                    success: {
                        iconTheme: {
                            primary: "#bd9a68",
                            secondary: "#ffffff",
                        },
                    },
                    error: {
                        duration: 4500,
                        style: {
                            background: "#a83e3e",
                            color: "#ffffff",
                        },
                    },
                }}
            />
        </>
    );
}
