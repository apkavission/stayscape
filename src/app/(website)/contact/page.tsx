
"use client";

import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "react-hot-toast";

import Container from "@/components/common/Container";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";
import { enquiryService } from "@/services/enquiry.service";

const validationSchema = Yup.object({
    name: Yup.string().trim().min(2, "Name must contain at least 2 characters").required("Name is required"),
    email: Yup.string().email("Enter a valid email address").required("Email is required"),
    phone: Yup.string().trim().min(7, "Enter a valid phone number").required("Phone number is required"),
    subject: Yup.string().required("Please select a subject"),
    message: Yup.string().trim().min(15, "Message must contain at least 15 characters").max(1500, "Message is too long").required("Message is required"),
});

const inputClass =
    "mt-2 w-full rounded-xl border border-[#e6e1d8] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#bd9a68]";

const errorClass = "mt-1 text-xs text-red-600";

export default function ContactPage() {
    return (
        <div className="section-padding">
            <Container>
                <SectionHeading
                    eyebrow="We are here to help"
                    title="Get in touch"
                    description="Have a question about a stay, booking or partnership? Send us a message."
                    centered
                />

                <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                    <div className="rounded-2xl bg-[#27382f] p-8 text-white">
                        <h2 className="heading-font text-2xl font-semibold">
                            Contact information
                        </h2>
                        <p className="mt-4 text-sm leading-7 text-white/65">
                            Reach out to our demo support team. Enquiries submitted here
                            will be stored locally in this browser.
                        </p>

                        <div className="mt-10 space-y-7">
                            <div className="flex gap-4">
                                <Mail className="text-[#bd9a68]" />
                                <div>
                                    <p className="text-sm font-semibold">Email</p>
                                    <p className="mt-1 text-sm text-white/65">
                                        support@stayscape.example
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <Phone className="text-[#bd9a68]" />
                                <div>
                                    <p className="text-sm font-semibold">Phone</p>
                                    <p className="mt-1 text-sm text-white/65">
                                        +91 90000 00000
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <MapPin className="text-[#bd9a68]" />
                                <div>
                                    <p className="text-sm font-semibold">Location</p>
                                    <p className="mt-1 text-sm text-white/65">India</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-[#eae6df] bg-white p-7 md:p-9">
                        <h2 className="heading-font text-2xl font-semibold text-[#27382f]">
                            Send us a message
                        </h2>

                        <Formik
                            initialValues={{
                                name: "",
                                email: "",
                                phone: "",
                                subject: "",
                                message: "",
                            }}
                            validationSchema={validationSchema}
                            onSubmit={async (values, helpers) => {
                                try {
                                    enquiryService.create(values);
                                    toast.success("Your enquiry has been submitted.");
                                    helpers.resetForm();
                                } catch {
                                    toast.error("Unable to submit your enquiry.");
                                } finally {
                                    helpers.setSubmitting(false);
                                }
                            }}
                        >
                            {({ isSubmitting }) => (
                                <Form className="mt-7 space-y-5">
                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <label className="block text-sm font-medium text-[#27382f]">
                                            Full name
                                            <Field name="name" placeholder="Your name" className={inputClass} />
                                            <ErrorMessage name="name" component="p" className={errorClass} />
                                        </label>
                                        <label className="block text-sm font-medium text-[#27382f]">
                                            Email address
                                            <Field name="email" type="email" placeholder="you@example.com" className={inputClass} />
                                            <ErrorMessage name="email" component="p" className={errorClass} />
                                        </label>
                                    </div>

                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <label className="block text-sm font-medium text-[#27382f]">
                                            Phone number
                                            <Field name="phone" placeholder="Your phone number" className={inputClass} />
                                            <ErrorMessage name="phone" component="p" className={errorClass} />
                                        </label>
                                        <label className="block text-sm font-medium text-[#27382f]">
                                            Subject
                                            <Field as="select" name="subject" className={inputClass}>
                                                <option value="">Select a subject</option>
                                                <option value="Booking enquiry">Booking enquiry</option>
                                                <option value="Property information">Property information</option>
                                                <option value="Cancellation">Cancellation</option>
                                                <option value="Partnership">Partnership</option>
                                                <option value="Other">Other</option>
                                            </Field>
                                            <ErrorMessage name="subject" component="p" className={errorClass} />
                                        </label>
                                    </div>

                                    <label className="block text-sm font-medium text-[#27382f]">
                                        Message
                                        <Field
                                            as="textarea"
                                            name="message"
                                            rows={5}
                                            placeholder="How can we help you?"
                                            className={inputClass}
                                        />
                                        <ErrorMessage name="message" component="p" className={errorClass} />
                                    </label>

                                    <Button type="submit" loading={isSubmitting} className="w-full sm:w-auto">
                                        <Send size={16} /> Send message
                                    </Button>
                                </Form>
                            )}
                        </Formik>
                    </div>
                </div>
            </Container>
        </div>
    );
}
