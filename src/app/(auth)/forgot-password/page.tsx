
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import { authService } from "@/services/auth.service";

const schema = Yup.object({
    email: Yup.string().email("Enter a valid email").required("Email is required"),
});

export default function ForgotPasswordPage() {
    const router = useRouter();

    return (
        <div className="min-h-[70vh] bg-[#f2f0e9] py-16">
            <Container className="max-w-md">
                <div className="rounded-3xl bg-white p-8">
                    <h1 className="heading-font text-3xl font-semibold text-[#27382f]">
                        Forgot password?
                    </h1>
                    <p className="mt-3 text-sm leading-7 text-[#77796f]">
                        Enter your registered email address to continue with the demo
                        password reset.
                    </p>

                    <Formik
                        initialValues={{ email: "" }}
                        validationSchema={schema}
                        onSubmit={(values, helpers) => {
                            const exists = authService.getAllCustomers().some(
                                (user) => user.email.toLowerCase() === values.email.toLowerCase()
                            );

                            helpers.setSubmitting(false);

                            if (!exists) {
                                toast.error("No customer account found with this email.");
                                return;
                            }

                            router.push(`/reset-password?email=${encodeURIComponent(values.email)}`);
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="mt-7 space-y-5">
                                <label className="block text-sm font-medium text-[#27382f]">
                                    Email address
                                    <Field
                                        name="email"
                                        type="email"
                                        placeholder="you@example.com"
                                        className="mt-2 w-full rounded-xl border border-[#e6e1d8] px-4 py-3.5 text-sm outline-none focus:border-[#bd9a68]"
                                    />
                                    <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-600" />
                                </label>

                                <Button type="submit" loading={isSubmitting} className="w-full">
                                    Continue
                                </Button>
                            </Form>
                        )}
                    </Formik>

                    <Link href="/login" className="mt-6 block text-center text-sm font-semibold text-[#bd9a68]">
                        Back to login
                    </Link>
                </div>
            </Container>
        </div>
    );
}
