
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Eye, EyeOff, UserPlus } from "lucide-react";
import { toast } from "react-hot-toast";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import { authService } from "@/services/auth.service";

const schema = Yup.object({
    name: Yup.string().trim().min(2, "Name must contain at least 2 characters").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().trim().min(7, "Enter a valid phone number").required("Phone number is required"),
    password: Yup.string().min(8, "Password must be at least 8 characters").required("Password is required"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match")
        .required("Please confirm your password"),
    terms: Yup.boolean().oneOf([true], "Please accept the demo terms"),
});

const fieldClass =
    "mt-2 w-full rounded-xl border border-[#e6e1d8] px-4 py-3.5 text-sm outline-none focus:border-[#bd9a68]";

export default function SignupPage() {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="min-h-[75vh] bg-[#f2f0e9] py-16">
            <Container className="max-w-lg">
                <div className="rounded-3xl border border-[#eae6df] bg-white p-7 shadow-sm md:p-9">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2f0e9] text-[#bd9a68]">
                        <UserPlus size={26} />
                    </div>

                    <h1 className="heading-font mt-6 text-center text-3xl font-semibold text-[#27382f]">
                        Create your account
                    </h1>
                    <p className="mt-3 text-center text-sm text-[#77796f]">
                        Join us and start discovering beautiful stays.
                    </p>

                    <Formik
                        initialValues={{
                            name: "",
                            email: "",
                            phone: "",
                            password: "",
                            confirmPassword: "",
                            terms: false,
                        }}
                        validationSchema={schema}
                        onSubmit={async (values, helpers) => {
                            try {
                                await authService.signup({
                                    name: values.name,
                                    email: values.email,
                                    phone: values.phone,
                                    password: values.password,
                                });
                                toast.success("Your demo account has been created.");
                                router.push("/dashboard");
                            } catch (error) {
                                toast.error(
                                    error instanceof Error ? error.message : "Signup failed."
                                );
                            } finally {
                                helpers.setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="mt-8 space-y-4">
                                <label className="block text-sm font-medium text-[#27382f]">
                                    Full name
                                    <Field name="name" placeholder="Your full name" className={fieldClass} />
                                    <ErrorMessage name="name" component="p" className="mt-1 text-xs text-red-600" />
                                </label>

                                <label className="block text-sm font-medium text-[#27382f]">
                                    Email address
                                    <Field name="email" type="email" placeholder="you@example.com" className={fieldClass} />
                                    <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-600" />
                                </label>

                                <label className="block text-sm font-medium text-[#27382f]">
                                    Phone number
                                    <Field name="phone" placeholder="Phone number" className={fieldClass} />
                                    <ErrorMessage name="phone" component="p" className="mt-1 text-xs text-red-600" />
                                </label>

                                <label className="block text-sm font-medium text-[#27382f]">
                                    Password
                                    <span className="relative mt-2 block">
                                        <Field
                                            name="password"
                                            type={showPassword ? "text" : "password"}
                                            placeholder="At least 8 characters"
                                            className={`${fieldClass} !mt-0 pr-12`}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#77796f]"
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </button>
                                    </span>
                                    <ErrorMessage name="password" component="p" className="mt-1 text-xs text-red-600" />
                                </label>

                                <label className="block text-sm font-medium text-[#27382f]">
                                    Confirm password
                                    <Field
                                        name="confirmPassword"
                                        type="password"
                                        placeholder="Confirm your password"
                                        className={fieldClass}
                                    />
                                    <ErrorMessage name="confirmPassword" component="p" className="mt-1 text-xs text-red-600" />
                                </label>

                                <label className="flex items-start gap-2 text-xs leading-5 text-[#77796f]">
                                    <Field type="checkbox" name="terms" className="mt-1 accent-[#27382f]" />
                                    I agree to the demo{" "}
                                    <Link href="/terms" className="font-semibold text-[#bd9a68]">
                                        Terms & Conditions
                                    </Link>
                                </label>
                                <ErrorMessage name="terms" component="p" className="text-xs text-red-600" />

                                <Button type="submit" loading={isSubmitting} className="w-full">
                                    Create account
                                </Button>
                            </Form>
                        )}
                    </Formik>

                    <p className="mt-7 text-center text-sm text-[#77796f]">
                        Already registered?{" "}
                        <Link href="/login" className="font-semibold text-[#bd9a68]">
                            Login
                        </Link>
                    </p>
                </div>
            </Container>
        </div>
    );
}
