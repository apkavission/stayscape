
import Container from "@/components/common/Container";

export default function CancellationPolicyPage() {
    return (
        <div className="section-padding">
            <Container className="max-w-4xl">
                <span className="text-xs font-semibold uppercase tracking-[3px] text-[#bd9a68]">
                    Booking information
                </span>
                <h1 className="heading-font mt-4 text-4xl font-semibold text-[#27382f]">
                    Cancellation Policy
                </h1>
                <p className="mt-4 text-sm text-[#77796f]">
                    Demo policy · Last updated: December 2026
                </p>

                <div className="mt-10 space-y-8 text-sm leading-8 text-[#77796f]">
                    <section>
                        <h2 className="text-lg font-semibold text-[#27382f]">
                            Cancellation in this demonstration
                        </h2>
                        <p className="mt-3">
                            Eligible demo bookings can be cancelled from the customer
                            dashboard. A confirmation dialog appears before the cancellation
                            is recorded.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-[#27382f]">
                            Refund demonstration
                        </h2>
                        <p className="mt-3">
                            The demo may update booking and payment status for interface
                            demonstration. It does not transfer money or initiate a real
                            refund.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-lg font-semibold text-[#27382f]">
                            Actual property cancellation rules
                        </h2>
                        <p className="mt-3">
                            Real accommodation providers may have different cancellation
                            deadlines, charges, non-refundable rates and refund conditions.
                            These rules must be confirmed with the property before a real
                            booking is accepted.
                        </p>
                    </section>
                </div>
            </Container>
        </div>
    );
}
