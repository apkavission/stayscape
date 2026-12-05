
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { authService, type PublicUser } from "@/services/auth.service";

export default function AdminCustomersPage() {
    const [customers, setCustomers] = useState<PublicUser[]>([]);

    useEffect(() => {
        setCustomers(authService.getAllCustomers());
    }, []);

    return (
        <div>
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Customers
            </h1>
            <p className="mt-2 text-sm text-[#77796f]">
                Customer accounts registered in this browser.
            </p>

            <div className="mt-7 overflow-x-auto rounded-2xl border border-[#eae6df] bg-white">
                <table className="w-full min-w-[600px] text-left text-sm">
                    <thead className="bg-[#f2f0e9] text-xs uppercase text-[#77796f]">
                        <tr>
                            <th className="p-4">Customer</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Phone</th>
                            <th className="p-4">Details</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eeeae3]">
                        {customers.map((customer) => (
                            <tr key={customer.id}>
                                <td className="p-4 font-semibold text-[#27382f]">{customer.name}</td>
                                <td className="p-4">{customer.email}</td>
                                <td className="p-4">{customer.phone || "—"}</td>
                                <td className="p-4">
                                    <Link
                                        href={`/admin/customers/${customer.id}`}
                                        className="font-semibold text-[#bd9a68]"
                                    >
                                        View
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {customers.length === 0 && (
                    <p className="p-10 text-center text-sm text-[#77796f]">
                        No customer accounts found.
                    </p>
                )}
            </div>
        </div>
    );
}
