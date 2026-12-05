
"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import Button from "@/components/common/Button";
import { authService } from "@/services/auth.service";

const schema = Yup.object({
    currentPassword: Yup.string().required("Current password is required"),
    password: Yup.string().min(8, "Password must contain at least 8 characters").required("New password is required"),
    confirmPassword: Yup.string().oneOf([Yup.ref("password")], "Passwords do not match").required("Confirm your password"),
});

export default function SettingsPage() {
    return (
        <div>
            <h2 className="heading-font text-2xl font-semibold text-[#27382f]">
                Account settings
            </h2>
            <p className="mt-2 text-sm text-[#77796f]">
                Update your demo account password.
            </p>

            <div className="mt-7 rounded-2xl border border-[#eae6df] bg-white p-6">
                <h3 className="text-lg font-semibold text-[#27382f]">
                    Change password
                </h3>

                <Formik
                    initialValues={{
                        currentPassword: "",
                        password: "",
                        confirmPassword: "",
                    }}
                    validationSchema={schema}
                    onSubmit={async (values, helpers) => {
                        try {
                            await authService.changePassword(
                                values.currentPassword,
                                values.password
                            );
                            toast.success("Password updated successfully.");
                            helpers.resetForm();
                        } catch (error) {
                            toast.error(error instanceof Error ? error.message : "Unable to update password.");
                        } finally {
                            helpers.setSubmitting(false);
                        }
                    }}
                >
                    {({ isSubmitting }) => (
                        <Form className="mt-6 max-w-xl space-y-5">
                            {[
                                ["currentPassword", "Current password"],
                                ["password", "New password"],
                                ["confirmPassword", "Confirm new password"],
                            ].map(([name, label]) => (
                                <label key={name} className="block text-sm font-medium text-[#27382f]">
                                    {label}
                                    <Field
                                        name={name}
                                        type="password"
                                        className="mt-2 w-full rounded-xl border border-[#e6e1d8] px-4 py-3 text-sm"
                                    />
                                    <ErrorMessage name={name} component="p" className="mt-1 text-xs text-red-600" />
                                </label>
                            ))}

                            <Button type="submit" loading={isSubmitting}>
                                Update password
                            </Button>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}
