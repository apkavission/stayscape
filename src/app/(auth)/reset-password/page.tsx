
"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import PageLoader from "@/components/loaders/PageLoader";
import { authService } from "@/services/auth.service";

const schema = Yup.object({
    password: Yup.string().min(8, "Password must be at least 8 characters").required("New password is required"),
    confirmPassword: Yup.string().oneOf([Yup.ref("password")], "Passwords do not match").required("Confirm your password"),
});

function ResetContent() {
    const router = useRouter();
    const params = useSearchParams();
    const email = params.get("email") ?? "";

    return (
        <div className="min-h-[70vh] bg-[#f2f0e9] py-16">
            <Container className="max-w-md">
                <div className="rounded-3xl bg-white p-8">
                    <h1 className="heading-font text-3xl font-semibold text-[#27382f]">
                        Create a new password
                    </h1>
                    <p className="mt-3 text-sm text-[#77796f]">
                        Account: {email || "Not specified"}
                    </p>

                    <Formik
                        initialValues={{ password: "", confirmPassword: "" }}
                        validationSchema={schema}
                        onSubmit={async (values, helpers) => {
                            try {
                                if (!email) throw new Error("Password reset email is missing.");

                                await authService.resetPassword(email, values.password);
                                toast.success("Demo password updated successfully.");
                                router.push("/login");
                            } catch (error) {
                                toast.error(error instanceof Error ? error.message : "Unable to reset password.");
                            } finally {
                                helpers.setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="mt-7 space-y-5">
                                <label className="block text-sm font-medium text-[#27382f]">
                                    New password
                                    <Field name="password" type="password" className="mt-2 w-full rounded-xl border border-[#e6e1d8] px-4 py-3.5 text-sm" />
                                    <ErrorMessage name="password" component="p" className="mt-1 text-xs text-red-600" />
                                </label>

                                <label className="block text-sm font-medium text-[#27382f]">
                                    Confirm password
                                    <Field name="confirmPassword" type="password" className="mt-2 w-full rounded-xl border border-[#e6e1d8] px-4 py-3.5 text-sm" />
                                    <ErrorMessage name="confirmPassword" component="p" className="mt-1 text-xs text-red-600" />
                                </label>

                                <Button type="submit" loading={isSubmitting} className="w-full">
                                    Update password
                                </Button>
                            </Form>
                        )}
                    </Formik>
                </div>
            </Container>
        </div>
    );
}

export default function ResetPasswordPage() {
    return (
        <Suspense fallback={<PageLoader />}>
            <ResetContent />
        </Suspense>
    );
}
