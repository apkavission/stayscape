
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PageLoader from "@/components/loaders/PageLoader";
import { authService } from "@/services/auth.service";

export default function AdminGuard({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();
    const [allowed, setAllowed] = useState(false);

    useEffect(() => {
        const user = authService.getCurrentUser();

        if (!user) {
            router.replace("/admin/login");
            return;
        }

        if (user.role !== "admin") {
            router.replace("/dashboard");
            return;
        }

        setAllowed(true);
    }, [router]);

    if (!allowed) return <PageLoader />;

    return <>{children}</>;
}
