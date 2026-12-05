
import PropertyForm from "@/components/admin/PropertyForm";

export default function NewPropertyPage() {
    return (
        <div>
            <h1 className="heading-font text-2xl font-semibold text-[#27382f]">
                Add new property
            </h1>
            <p className="mt-2 text-sm text-[#77796f]">
                Enter property details and room information.
            </p>
            <div className="mt-7">
                <PropertyForm mode="create" />
            </div>
        </div>
    );
}
