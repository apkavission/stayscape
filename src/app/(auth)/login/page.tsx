
"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { toast } from "react-hot-toast";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import PageLoader from "@/components/loaders/PageLoader";
import { authService } from "@/services/auth.service";

const schema = Yup.object({
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
});

function LoginContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="min-h-[75vh] bg-[#f2f0e9] py-16">
            <Container className="max-w-md">
                <div className="rounded-3xl border border-[#eae6df] bg-white p-7 shadow-sm md:p-9">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2f0e9] text-[#bd9a68]">
                        <LockKeyhole size={26} />
                    </div>

                    <h1 className="heading-font mt-6 text-center text-3xl font-semibold text-[#27382f]">
                        Welcome back
                    </h1>
                    <p className="mt-3 text-center text-sm text-[#77796f]">
                        Sign in to continue to your account.
                    </p>

                    <Formik
                        initialValues={{ email: "", password: "" }}
                        validationSchema={schema}
                        onSubmit={async (values, helpers) => {
                            try {
                                const user = await authService.login(values.email, values.password);
                                toast.success("Login successful.");

                                const next = searchParams.get("next");
                                router.push(
                                    next && next.startsWith("/") && !next.startsWith("//")
                                        ? next
                                        : user.role === "admin"
                                            ? "/admin/dashboard"
                                            : "/dashboard"
                                );
                            } catch (error) {
                                toast.error(
                                    error instanceof Error ? error.message : "Login failed."
                                );
                            } finally {
                                helpers.setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="mt-8 space-y-5">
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

                                <label className="block text-sm font-medium text-[#27382f]">
                                    Password
                                    <span className="relative mt-2 block">
                                        <Field
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="Enter your password"
                                            className="w-full rounded-xl border border-[#e6e1d8] px-4 py-3.5 pr-12 text-sm outline-none focus:border-[#bd9a68]"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#77796f]"
                                            aria-label="Toggle password visibility"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </span>
                                    <ErrorMessage name="password" component="p" className="mt-1 text-xs text-red-600" />
                                </label>

                                <div className="text-right">
                                    <Link href="/forgot-password" className="text-xs font-semibold text-[#bd9a68]">
                                        Forgot password?
                                    </Link>
                                </div>

                                <Button type="submit" loading={isSubmitting} className="w-full">
                                    Login
                                </Button>
                            </Form>
                        )}
                    </Formik>

                    <p className="mt-7 text-center text-sm text-[#77796f]">
                        Don't have an account?{" "}
                        <Link href="/signup" className="font-semibold text-[#bd9a68]">
                            Create account
                        </Link>
                    </p>
                </div>
            </Container>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<PageLoader />}>
            <LoginContent />
        </Suspense>
    );
}
