
"use client";

import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { authService, type PublicUser } from "@/services/auth.service";
import Button from "@/components/common/Button";

const schema = Yup.object({
    name: Yup.string().trim().min(2, "Enter your name").required("Name is required"),
    phone: Yup.string().trim().min(7, "Enter a valid phone number").required("Phone is required"),
});

export default function ProfilePage() {
    const [user, setUser] = useState<PublicUser | null>(null);

    useEffect(() => {
        setUser(authService.getCurrentUser());
    }, []);

    if (!user) return null;

    return (
        <div>
            <h2 className="heading-font text-2xl font-semibold text-[#27382f]">
                My profile
            </h2>
            <p className="mt-2 text-sm text-[#77796f]">
                Manage your personal account details.
            </p>

            <div className="mt-7 rounded-2xl border border-[#eae6df] bg-white p-6">
                <Formik
                    enableReinitialize
                    initialValues={{ name: user.name, phone: user.phone }}
                    validationSchema={schema}
                    onSubmit={(values, helpers) => {
                        try {
                            const updated = authService.updateProfile(values);
                            setUser(updated);
                            toast.success("Profile updated.");
                        } catch (error) {
                            toast.error(error instanceof Error ? error.message : "Unable to update profile.");
                        } finally {
                            helpers.setSubmitting(false);
                        }
                    }}
                >
                    {({ isSubmitting }) => (
                        <Form className="max-w-xl space-y-5">
                            <label className="block text-sm font-medium text-[#27382f]">
                                Full name
                                <Field name="name" className="mt-2 w-full rounded-xl border border-[#e6e1d8] px-4 py-3 text-sm" />
                                <ErrorMessage name="name" component="p" className="mt-1 text-xs text-red-600" />
                            </label>

                            <label className="block text-sm font-medium text-[#27382f]">
                                Email address
                                <input
                                    value={user.email}
                                    disabled
                                    className="mt-2 w-full rounded-xl border border-[#e6e1d8] bg-[#f5f3ee] px-4 py-3 text-sm text-[#77796f]"
                                />
                                <span className="mt-1 block text-xs text-[#999]">
                                    Email cannot be changed in this demo.
                                </span>
                            </label>

                            <label className="block text-sm font-medium text-[#27382f]">
                                Phone number
                                <Field name="phone" className="mt-2 w-full rounded-xl border border-[#e6e1d8] px-4 py-3 text-sm" />
                                <ErrorMessage name="phone" component="p" className="mt-1 text-xs text-red-600" />
                            </label>

                            <Button type="submit" loading={isSubmitting}>
                                Save changes
                            </Button>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}
