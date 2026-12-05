
import Container from "@/components/common/Container";

const sections = [
    {
        title: "1. Information in this demo",
        text: "This frontend demonstration may store account details, profile information, wishlist items, booking details and contact enquiries in your browser's local storage.",
    },
    {
        title: "2. How information is used",
        text: "Information entered in the demo is used only to demonstrate website features such as account management, property selection, booking history and enquiry management.",
    },
    {
        title: "3. Local browser storage",
        text: "Demo information remains in the browser where it was entered. Clearing browser storage or using a different browser may remove or make that information unavailable.",
    },
    {
        title: "4. Payments",
        text: "The current demonstration does not collect card details or process real financial transactions.",
    },
    {
        title: "5. Security limitations",
        text: "Local browser storage is not a secure production database. Do not enter sensitive personal, identity, financial or payment information into this demonstration.",
    },
    {
        title: "6. Future production version",
        text: "A production privacy policy must be prepared after the final business identity, data processing arrangements, service providers and applicable legal requirements have been established.",
    },
];

export default function PrivacyPolicyPage() {
    return (
        <div className="section-padding">
            <Container className="max-w-4xl">
                <span className="text-xs font-semibold uppercase tracking-[3px] text-[#bd9a68]">
                    Legal information
                </span>
                <h1 className="heading-font mt-4 text-4xl font-semibold text-[#27382f]">
                    Privacy Policy
                </h1>
                <p className="mt-4 text-sm text-[#77796f]">
                    Demo website policy · Last updated: December 2026
                </p>

                <div className="mt-10 space-y-8">
                    {sections.map((section) => (
                        <section key={section.title}>
                            <h2 className="text-lg font-semibold text-[#27382f]">
                                {section.title}
                            </h2>
                            <p className="mt-3 text-sm leading-8 text-[#77796f]">
                                {section.text}
                            </p>
                        </section>
                    ))}
                </div>
            </Container>
        </div>
    );
}
