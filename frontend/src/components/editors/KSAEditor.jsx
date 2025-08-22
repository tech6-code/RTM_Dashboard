import React, { useState } from "react";
import { updateCountryDetails } from "../../helper/Helper";
import { toast } from "react-toastify";

const KSAEditor = ({ countryData }) => {
    const [registration, setRegistration] = useState(countryData.registration || []);
    const [total, setTotal] = useState(countryData.total || 0);
    const [registerPaymentTerm, setRegisterPaymentTerm] = useState(countryData.registerPaymentTerm || 0);
    const [timePeriod, setTimePeriod] = useState(countryData.timePeriod || "");
    const [saving, setSaving] = useState(false);

    // const calculateTotal = () => {
    //     return registration.reduce((acc, item) => acc + (Number(item.fee) || 0), 0);
    // };

    const handleFeeChange = (index, newFee) => {
        const updated = [...registration];

        // updated[index].fee = Number(newFee);
        // setRegistration(updated);

        // Allow empty input while typing, otherwise convert to number
        if (newFee === "") {
            updated[index].fee = "";
        } else {
            const parsedFee = parseFloat(newFee);
            updated[index].fee = isNaN(parsedFee) ? "" : parsedFee;
        }

        // setTotal(calculateTotal());
        setRegistration(updated);

        // Calculate total only with valid fees
        const newTotal = updated.reduce((acc, item) => acc + (Number(item.fee) || 0), 0);
        setTotal(newTotal);
    };

    const handleSave = async () => {
        setSaving(true);

        const sanitizedRegistration = registration.map((item) => ({
            ...item,
            fee: Number(item.fee) || 0,
        }));

        const updatedData = {
            ...countryData,
            // registration,
            // total,
            // timePeriod,
            // registerPaymentTerm,
            registration: sanitizedRegistration,
            total: Number(total) || 0,
            timePeriod,
            registerPaymentTerm: Number(registerPaymentTerm) || 0,
        };

        try {
            await updateCountryDetails(countryData.countryName, updatedData);
            toast.success("KSA data updated successfully!");
        } catch (error) {
            toast.error("Failed to update KSA data.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="border bg-white p-4 rounded">
            <h2 className="text-lg font-semibold mb-4">{countryData.countryName} - KSA Editor</h2>

            {/* Display Basic Info */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                    <label className="block text-sm mb-1">Country Name</label>
                    <input type="text" value={countryData.countryName} disabled className="w-full border rounded px-3 py-2 bg-gray-100" />
                </div>
                <div>
                    <label className="block text-sm mb-1">Structure Type</label>
                    <input type="text" value={countryData.structureType} disabled className="w-full border rounded px-3 py-2 bg-gray-100" />
                </div>
            </div>

            {/* Registration Fees */}
            <h3 className="font-medium mt-6 mb-2">Registration</h3>
            {registration.map((item, idx) => (
                <div key={idx} className="mb-2 flex items-center gap-2">
                    <label className="w-48">{item.label}</label>
                    <input
                        type="number"
                        value={item.fee}
                        onChange={(e) => handleFeeChange(idx, e.target.value)}
                        onWheel={(e) => e.target.blur()}
                        className="border px-2 py-1 rounded w-32"
                    />
                </div>
            ))}

            {/* Summary Fields */}
            <h3 className="font-medium mt-6">Summary Fields</h3>
            <div className="grid grid-cols-3 gap-4 mt-4">
                <div>
                    <label className="block text-sm mb-1">Total (AED)</label>
                    <input
                        type="number"
                        value={total}
                        onChange={(e) => setTotal(Number(e.target.value))}
                        disabled
                        className="border px-2 py-1 rounded bg-gray-100 w-full"
                    />
                </div>
                <div>
                    <label className="block text-sm mb-1">Register Payment Term</label>
                    <input
                        type="text"
                        value={registerPaymentTerm}
                        placeholder="Register Payment Term"
                        onChange={(e) => setRegisterPaymentTerm(e.target.value)}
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

            <button
                className="mt-6 bg-blue-600 text-white px-4 py-2 rounded"
                onClick={handleSave}
                disabled={saving}
            >
                {saving ? "Saving..." : "Save"}
            </button>
        </div>
    );
};

export default KSAEditor;
