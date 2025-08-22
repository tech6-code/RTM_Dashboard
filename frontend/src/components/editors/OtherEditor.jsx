import React, { useState } from "react";
import { updateCountryDetails } from "../../helper/Helper";
import { toast } from "react-toastify";

const OtherEditor = ({ countryData }) => {
    const [fee, setFee] = useState(countryData.fee || 0);
    const [timePeriod, setTimePeriod] = useState(countryData.timePeriod || "");
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        setSaving(true);

        // Safely parse fee
        const parsedFee = parseFloat(fee);
        const sanitizedFee = isNaN(parsedFee) ? 0 : parsedFee;

        const updatedData = {
            ...countryData,
            // fee,
            fee: sanitizedFee,
            timePeriod,
        };

        try {
            await updateCountryDetails(countryData.countryName, updatedData);
            toast.success("Data updated successfully!");
        } catch (error) {
            toast.error("Failed to update data.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="border bg-white p-4 rounded">
            <h2 className="text-lg font-semibold mb-4">{countryData.countryName} - Simple Editor</h2>

            {/* Meta Info */}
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

            {/* Editable Fields */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                    <label className="block text-sm mb-1">Fee (AED)</label>
                    <input
                        type="number"
                        value={fee}
                        onChange={(e) => setFee(e.target.value)}
                        onWheel={(e) => e.target.blur()}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
                <div>
                    <label className="block text-sm mb-1">Time Period</label>
                    <input
                        type="text"
                        value={timePeriod}
                        onChange={(e) => setTimePeriod(e.target.value)}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
            </div>

            {/* Save Button */}
            <button
                onClick={handleSave}
                disabled={saving}
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                {saving ? "Saving..." : "Save"}
            </button>
        </div>
    );
};

export default OtherEditor;
