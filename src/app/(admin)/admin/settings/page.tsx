
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import { LogOut, RotateCcw, ShieldAlert } from "lucide-react";

import { authService } from "@/services/auth.service";
import ConfirmModal from "@/components/modals/ConfirmModal";
import Button from "@/components/common/Button";

export default function AdminSettingsPage() {
    const router = useRouter();
    const [logoutOpen, setLogoutOpen] = useState(false);
    const [resetOpen, setResetOpen] = useState(false);

    const logout = () => {
        authService.logout();
        toast.success("Admin logged out.");
        router.replace("/admin/login");
    };

    const resetDemo = () => {
        const keys = [
            "hospitality_demo_properties",
            "hospitality_demo_bookings",
            "hospitality_demo_offers",
            "hospitality_demo_enquiries",
            "hospitality_demo_reviews",
            "hospitality_demo_custom_amenities",
            "hospitality_demo_website_content",
        ];

        keys.forEach((key) => localStorage.removeItem(key));
        toast.success("Demo data reset. Refresh the page to reload defaults.");
        setResetOpen(false);
    };

    return (
        <div>
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Admin settings
            </h1>
            <p className="mt-2 text-sm text-[#77796f]">
                Demo administration and session controls.
            </p>

            <div className="mt-7 space-y-5">
                <section className="rounded-2xl border border-[#eae6df] bg-white p-6">
                    <h2 className="font-semibold text-[#27382f]">Admin session</h2>
                    <p className="mt-2 text-sm text-[#77796f]">
                        Sign out of the current local demo administrator session.
                    </p>
                    <Button
                        variant="outline"
                        className="mt-5"
                        onClick={() => setLogoutOpen(true)}
                    >
                        <LogOut size={16} /> Logout
                    </Button>
                </section>

                <section className="rounded-2xl border border-red-100 bg-white p-6">
                    <div className="flex items-center gap-2 text-red-700">
                        <ShieldAlert size={19} />
                        <h2 className="font-semibold">Reset demo data</h2>
                    </div>
                    <p className="mt-2 text-sm text-[#77796f]">
                        Remove locally stored property edits, bookings, offers,
                        enquiries, reviews and website content overrides.
                    </p>
                    <Button
                        color="danger"
                        variant="outline"
                        className="mt-5"
                        onClick={() => setResetOpen(true)}
                    >
                        <RotateCcw size={16} /> Reset demo data
                    </Button>
                </section>
            </div>

            <ConfirmModal
                open={logoutOpen}
                title="Logout from admin?"
                description="You will need to sign in again to access the admin panel."
                confirmText="Logout"
                onConfirm={logout}
                onClose={() => setLogoutOpen(false)}
            />

            <ConfirmModal
                open={resetOpen}
                title="Reset all demo data?"
                description="This will remove locally saved property changes, bookings, offers, enquiries, reviews and content overrides. This cannot be undone."
                confirmText="Reset data"
                variant="danger"
                onConfirm={resetDemo}
                onClose={() => setResetOpen(false)}
            />
        </div>
    );
}
