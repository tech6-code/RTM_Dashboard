import React, { useState } from "react";
import { addTrademarkRegistrationCountry } from "../../helper/Helper";
import { toast } from "react-toastify";

const SimpleForm = () => {
    const [countryName, setCountryName] = useState("");
    const [fee, setFee] = useState("0");
    const [timePeriod, setTimePeriod] = useState("");
    const [saving, setSaving] = useState(false);

    const handleSubmit = async () => {
        setSaving(true);

        const payload = {
            countryName,
            structureType: "simple",
            fee: parseFloat(fee) || 0,
            timePeriod,
        };

        console.log(payload);

        try {
            await addTrademarkRegistrationCountry(payload);
            toast.success("Country added successfully");

            // Reset form
            setCountryName("");
            setFee("0");
            setTimePeriod("");
        } catch (error) {
            toast.error("Failed to add country");
            console.error(error);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="border bg-white p-4 rounded">
            <h2 className="text-lg font-semibold mb-4">Add New Country</h2>

            <div className="mb-4">
                <label className="block mb-1">Country Name</label>
                <input
                    type="text"
                    value={countryName}
                    onChange={(e) => setCountryName(e.target.value)}
                    className="w-full border px-3 py-2 rounded"
                />
            </div>

            <div className="mb-4">
                <label className="block mb-1">Fee (AED)</label>
                <input
                    type="number"
                    value={fee}
                    onChange={(e) => setFee(e.target.value)}
                    onWheel={(e) => e.target.blur()}
                    className="w-full border px-3 py-2 rounded"
                />
            </div>

            <div className="mb-4">
                <label className="block mb-1">Time Period</label>
                <input
                    type="text"
                    value={timePeriod}
                    onChange={(e) => setTimePeriod(e.target.value)}
                    className="w-full border px-3 py-2 rounded"
                    placeholder="e.g. 12 Months"
                />
            </div>

            <div className="mb-4">
                <label className="block font-semibold">Total Fee: {parseFloat(fee) || 0} AED</label>
            </div>

            <button
                onClick={handleSubmit}
                disabled={saving}
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                {saving ? "Saving..." : "Save Country"}
            </button>
        </div>
    );
};

export default SimpleForm;
