
"use client";

import { useRouter } from "next/navigation";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { ShieldCheck } from "lucide-react";

import Container from "@/components/common/Container";
import Button from "@/components/common/Button";
import { authService } from "@/services/auth.service";

const schema = Yup.object({
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    password: Yup.string().required("Password is required"),
});

export default function AdminLoginPage() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-[#f2f0e9] py-20">
            <Container className="max-w-md">
                <div className="rounded-3xl border border-[#eae6df] bg-white p-8">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f2f0e9] text-[#bd9a68]">
                        <ShieldCheck size={27} />
                    </div>

                    <h1 className="heading-font mt-6 text-center text-3xl font-semibold text-[#27382f]">
                        Admin login
                    </h1>
                    <p className="mt-3 text-center text-sm text-[#77796f]">
                        Sign in to manage the demo platform.
                    </p>

                    <Formik
                        initialValues={{ email: "", password: "" }}
                        validationSchema={schema}
                        onSubmit={async (values, helpers) => {
                            try {
                                await authService.loginAdmin(values.email, values.password);
                                toast.success("Admin login successful.");
                                router.push("/admin/dashboard");
                            } catch (error) {
                                toast.error(error instanceof Error ? error.message : "Admin login failed.");
                            } finally {
                                helpers.setSubmitting(false);
                            }
                        }}
                    >
                        {({ isSubmitting }) => (
                            <Form className="mt-8 space-y-5">
                                <label className="block text-sm font-medium text-[#27382f]">
                                    Email
                                    <Field
                                        name="email"
                                        type="email"
                                        placeholder="admin@staydemo.com"
                                        className="mt-2 w-full rounded-xl border border-[#e6e1d8] px-4 py-3.5 text-sm"
                                    />
                                    <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-600" />
                                </label>

                                <label className="block text-sm font-medium text-[#27382f]">
                                    Password
                                    <Field
                                        name="password"
                                        type="password"
                                        placeholder="Admin password"
                                        className="mt-2 w-full rounded-xl border border-[#e6e1d8] px-4 py-3.5 text-sm"
                                    />
                                    <ErrorMessage name="password" component="p" className="mt-1 text-xs text-red-600" />
                                </label>

                                <Button type="submit" loading={isSubmitting} className="w-full">
                                    Login to admin
                                </Button>
                            </Form>
                        )}
                    </Formik>

                    <div className="mt-7 rounded-xl bg-[#f2f0e9] p-4 text-xs leading-6 text-[#77796f]">
                        Demo credentials
                        <br />
                        Email: admin@staydemo.com
                        <br />
                        Password: DemoAdmin@123
                    </div>
                </div>
            </Container>
        </div>
    );
}
