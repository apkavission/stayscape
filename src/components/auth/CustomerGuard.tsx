
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PageLoader from "@/components/loaders/PageLoader";
import { authService } from "@/services/auth.service";

export default function CustomerGuard({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [allowed, setAllowed] = useState(false);

    useEffect(() => {
        const user = authService.getCurrentUser();

        if (!user) {
            router.replace("/login");
            return;
        }

        if (user.role !== "customer") {
            router.replace(user.role === "admin" ? "/admin/dashboard" : "/login");
            return;
        }

        setAllowed(true);
    }, [router]);

    if (!allowed) return <PageLoader />;

    return <>{children}</>;
}
