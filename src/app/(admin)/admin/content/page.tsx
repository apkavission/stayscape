
"use client";

import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { toast } from "react-hot-toast";
import { contentService, type WebsiteContent } from "@/services/content.service";
import Button from "@/components/common/Button";

const schema = Yup.object({
    siteName: Yup.string().required("Site name is required"),
    heroTitle: Yup.string().required("Hero title is required"),
    heroSubtitle: Yup.string().required("Hero subtitle is required"),
    contactEmail: Yup.string().email("Enter a valid email").required(),
    contactPhone: Yup.string().required(),
    footerText: Yup.string().required(),
    announcement: Yup.string().max(200, "Maximum 200 characters"),
});

const fields: { name: keyof WebsiteContent; label: string; multiline?: boolean }[] = [
    { name: "siteName", label: "Website name" },
    { name: "heroTitle", label: "Homepage hero title", multiline: true },
    { name: "heroSubtitle", label: "Homepage hero subtitle", multiline: true },
    { name: "contactEmail", label: "Contact email" },
    { name: "contactPhone", label: "Contact phone" },
    { name: "footerText", label: "Footer description", multiline: true },
    { name: "announcement", label: "Announcement bar text", multiline: true },
];

export default function AdminContentPage() {
    return (
        <div>
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Website content
            </h1>
            <p className="mt-2 text-sm text-[#77796f]">
                Manage demo website text and contact information.
            </p>

            <div className="mt-7 rounded-2xl border border-[#eae6df] bg-white p-6">
                <Formik
                    initialValues={contentService.get()}
                    validationSchema={schema}
                    onSubmit={(values, helpers) => {
                        try {
                            contentService.update(values);
                            toast.success("Website content saved.");
                        } catch {
                            toast.error("Unable to save website content.");
                        } finally {
                            helpers.setSubmitting(false);
                        }
                    }}
                >
                    {({ isSubmitting }) => (
                        <Form className="space-y-5">
                            {fields.map((field) => (
                                <label key={field.name} className="block text-sm font-medium text-[#27382f]">
                                    {field.label}
                                    <Field
                                        as={field.multiline ? "textarea" : "input"}
                                        name={field.name}
                                        rows={field.multiline ? 4 : undefined}
                                        className="mt-2 w-full rounded-xl border border-[#e6e1d8] px-4 py-3 text-sm outline-none focus:border-[#bd9a68]"
                                    />
                                </label>
                            ))}
                            <Button type="submit" loading={isSubmitting}>
                                Save website content
                            </Button>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}
