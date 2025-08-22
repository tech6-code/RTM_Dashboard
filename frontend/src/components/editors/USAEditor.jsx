import React, { useState } from "react";
import { updateCountryDetails } from "../../helper/Helper";
import { toast } from "react-toastify";

const USAEditor = ({ countryData }) => {
    const [fee, setFee] = useState(countryData.fee || 0);
    const [intentToUse, setIntentToUse] = useState(countryData.intentToUse || 0);
    const [timePeriod, setTimePeriod] = useState(countryData.timePeriod || "");
    const [paymentTerms, setPaymentTerms] = useState(countryData.paymentTerms || []);
    const [saving, setSaving] = useState(false);

    const handlePaymentChange = (index, field, value) => {
        const updated = [...paymentTerms];
        // updated[index][field] = field === "fee" ? Number(value) : value;

        if (field === "fee") {
            const parsed = parseFloat(value);
            updated[index][field] = isNaN(parsed) ? "" : parsed;
        } else {
            updated[index][field] = value;
        }

        setPaymentTerms(updated);
    };

    const handleSave = async () => {
        setSaving(true);

        // const updatedData = {
        //     ...countryData,
        //     fee,
        //     intentToUse,
        //     timePeriod,
        //     paymentTerms
        // };

        // Sanitize and fallback
        const sanitizedData = {
            ...countryData,
            fee: Number(fee) || 0,
            intentToUse: Number(intentToUse) || 0,
            timePeriod: timePeriod || "",
            paymentTerms: paymentTerms.map(term => ({
                label: term.label || "",
                fee: Number(term.fee) || 0
            }))
        };

        try {
            // await updateCountryDetails(countryData.countryName, updatedData);
            await updateCountryDetails(countryData.countryName, sanitizedData);
            toast.success("USA data updated successfully!");
        } catch (error) {
            toast.error("Failed to update USA data.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="border bg-white p-4 rounded">
            <h2 className="text-lg font-semibold mb-4">{countryData.countryName} - USA Editor</h2>

            {/* Metadata */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                    <label className="block text-sm mb-1">Country Name</label>
                    <input
                        type="text"
                        value={countryData.countryName}
                        disabled
                        className="w-full border rounded px-3 py-2 bg-gray-100"
                    />
                </div>
                <div>
                    <label className="block text-sm mb-1">Structure Type</label>
                    <input
                        type="text"
                        value={countryData.structureType}
                        disabled
                        className="w-full border rounded px-3 py-2 bg-gray-100"
                    />
                </div>
            </div>

            {/* Main Fee Info */}
            <div className="grid grid-cols-3 gap-4 mb-6">
                <div>
                    <label className="block text-sm mb-1">Fee (AED)</label>
                    <input
                        type="number"
                        value={fee}
                        onChange={(e) => setFee(Number(e.target.value))}
                        onWheel={(e) => e.target.blur()}
                        className="border px-2 py-1 rounded w-full"
                    />
                </div>
                <div>
                    <label className="block text-sm mb-1">Intent To Use (AED)</label>
                    <input
                        type="number"
                        value={intentToUse}
                        onChange={(e) => setIntentToUse(e.target.value)}
                        onWheel={(e) => e.target.blur()}
                        className="border px-2 py-1 rounded w-full"
                    />
                </div>
                <div>
                    <label className="block text-sm mb-1">Time Period</label>
                    <input
                        type="text"
                        value={timePeriod}
                        onChange={(e) => setTimePeriod(e.target.value)}
                        className="border px-2 py-1 rounded w-full"
                    />
                </div>
            </div>

            {/* Payment Terms */}
            <h3 className="font-medium mt-6 mb-2">Payment Terms</h3>
            {paymentTerms.map((term, index) => (
                <div key={index} className="flex items-center gap-4 mb-2">
                    <div className="flex-1">
                        <label className="block text-sm mb-1">Label</label>
                        <input
                            type="text"
                            value={term.label}
                            onChange={(e) => handlePaymentChange(index, "label", e.target.value)}
                            className="border px-2 py-1 rounded w-full"
                        />
                    </div>
                    <div className="flex-1">
                        <label className="block text-sm mb-1">Fee (AED)</label>
                        <input
                            type="number"
                            value={term.fee}
                            onChange={(e) => handlePaymentChange(index, "fee", e.target.value)}
                            onWheel={(e) => e.target.blur()}
                            className="border px-2 py-1 rounded w-full"
                        />
                    </div>
                </div>
            ))}

            {/* Save Button */}
            <button
                onClick={handleSave}
                disabled={saving}
                className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
            >
                {saving ? "Saving..." : "Save"}
            </button>
        </div>
    );
};

export default USAEditor;
