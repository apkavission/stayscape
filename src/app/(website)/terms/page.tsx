
import Container from "@/components/common/Container";

const sections = [
    ["1. Demonstration website", "This website is currently a frontend demonstration. Property listings, prices, availability, offers, reviews, booking records and payment outcomes are sample data and are not live commercial offers."],
    ["2. Accounts", "Demo accounts are stored in the current browser. They are not connected to a production identity system and cannot be used to access a real travel service."],
    ["3. Property information", "Property details and room information are illustrative. Actual property availability, descriptions, facilities and prices must be verified before any real-world booking."],
    ["4. Booking records", "A booking created in this demo is a local demonstration record. It does not create a contract with a hotel, resort, villa owner or accommodation provider."],
    ["5. Payments", "No real payment is collected. Demo payment selections and payment status are for interface demonstration only."],
    ["6. Acceptable use", "Users should not attempt to misuse the demonstration, interfere with its operation or submit sensitive information."],
    ["7. Production terms", "These sample terms are not a substitute for legally reviewed commercial terms. Final terms must be prepared for the operating business before launch."],
];

export default function TermsPage() {
    return (
        <div className="section-padding">
            <Container className="max-w-4xl">
                <span className="text-xs font-semibold uppercase tracking-[3px] text-[#bd9a68]">
                    Legal information
                </span>
                <h1 className="heading-font mt-4 text-4xl font-semibold text-[#27382f]">
                    Terms & Conditions
                </h1>
                <p className="mt-4 text-sm text-[#77796f]">
                    Demo website terms · Last updated: December 2026
                </p>
                <div className="mt-10 space-y-8">
                    {sections.map(([title, text]) => (
                        <section key={title}>
                            <h2 className="text-lg font-semibold text-[#27382f]">{title}</h2>
                            <p className="mt-3 text-sm leading-8 text-[#77796f]">{text}</p>
                        </section>
                    ))}
                </div>
            </Container>
        </div>
    );
}
