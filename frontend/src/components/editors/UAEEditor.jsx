// // src/components/editors/UAEEditor.jsx
import React, { useState } from "react";
import { toast } from "react-toastify";
import { updateCountryDetails } from "../../helper/Helper";

const UAEEditor = ({ countryData }) => {
    const [search, setSearch] = useState(countryData.search || []);
    const [registration, setRegistration] = useState(countryData.registration || []);
    const [total, setTotal] = useState(countryData.total || 0);
    const [searchPaymentTerm, setSearchPaymentTerm] = useState(countryData.searchPaymentTerm || 0);
    const [registerPaymentTerm, setRegisterPaymentTerm] = useState(countryData.registerPaymentTerm || 0);
    const [saving, setSaving] = useState(false);

    const handleFeeChange = (section, index, newFee) => {
        const updated = [...section];
        // updated[index].fee = parseFloat(newFee);
        const parsedFee = parseFloat(newFee);

        if (isNaN(parsedFee)) {
            updated[index].fee = ""; // optional: set to empty string or keep previous value
        } else {
            updated[index].fee = parsedFee;
        }

        const newTotal = updated.reduce((acc, item) => acc + (item.fee || 0), 0);
        setTotal(newTotal);

        return updated;
    };

    const handleSearchFeeChange = (section, index, newFee) => {

        const updated = [...section];
        // updated[index].fee = Number(newFee);
        const parsedFee = parseFloat(newFee);

        if (isNaN(parsedFee)) {
            updated[index].fee = "";
        } else {
            updated[index].fee = parsedFee;
        }

        return updated;
    }

    const handleTimePeriodChange = (section, index, newValue) => {
        const updated = [...section];
        updated[index].timePeriod = newValue;
        return updated;
    };

    // Santizied Inputs
    const sanitizeSection = (section) =>
        section.map((item) => ({
            ...item,
            fee: item.fee ? Number(item.fee) : 0,
        }));

    const handleSave = async () => {
        setSaving(true);

        const sanitizedSearch = sanitizeSection(search);
        const sanitizedRegistration = sanitizeSection(registration);

        const updatedData = {
            ...countryData,
            // search,
            // registration,
            // total,
            // searchPaymentTerm,
            // registerPaymentTerm,
            search: sanitizedSearch,
            registration: sanitizedRegistration,
            total: Number(total) || 0,
            searchPaymentTerm: Number(searchPaymentTerm) || 0,
            registerPaymentTerm: Number(registerPaymentTerm) || 0,
        };

        try {
            await updateCountryDetails(countryData.countryName, updatedData);
            toast.success("UAE data updated successfully!");
        } catch (error) {
            toast.error("Failed to update data!");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="border bg-white p-4 rounded">
            <h2 className="text-lg font-semibold mb-4">{countryData.countryName} - UAE Editor</h2>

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

            {/* Search Fees */}
            <h3 className="font-medium">Search</h3>
            {search.map((item, idx) =>
                item.label ? (
                    <div key={idx} className="mb-2 flex items-center gap-2">
                        <label className="w-48">{item.label}</label>
                        <input
                            type="number"
                            value={item.fee}
                            onChange={(e) => setSearch(handleSearchFeeChange(search, idx, e.target.value))}
                            onWheel={(e) => e.target.blur()}
                            className="border px-2 py-1 rounded w-32"
                        />
                    </div>
                ) : "timePeriod" in item ? (
                    <div key={idx} className="mb-4 flex items-center gap-2">
                        <label className="w-48">Search Time Period</label>
                        <input
                            type="text"
                            value={item.timePeriod}
                            onChange={(e) => setSearch(handleTimePeriodChange(search, idx, e.target.value))}
                            className="border px-2 py-1 rounded w-48"
                        />
                    </div>
                ) : null
            )}

            {/* Registration Fees */}
            <h3 className="font-medium mt-6">Registration</h3>
            {registration.map((item, idx) =>
                item.label ? (
                    <div key={idx} className="mb-2 flex items-center gap-2">
                        <label className="w-48">{item.label}</label>
                        <input
                            type="number"
                            value={item.fee}
                            onChange={(e) =>
                                setRegistration(handleFeeChange(registration, idx, e.target.value))
                            }
                            onWheel={(e) => e.target.blur()}
                            className="border px-2 py-1 rounded w-32"
                        />
                    </div>
                ) : item.timePeriod ? (
                    <div key={idx} className="mb-4 flex items-center gap-2">
                        <label className="w-48">Registration Time Period</label>
                        <input
                            type="text"
                            value={item.timePeriod}
                            onChange={(e) =>
                                setRegistration(handleTimePeriodChange(registration, idx, e.target.value))
                            }
                            className="border px-2 py-1 rounded w-48"
                        />
                    </div>
                ) : null
            )}

            {/* Totals Section */}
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
                    <label className="block text-sm mb-1">Search Payment Term</label>
                    <input
                        type="text"
                        value={searchPaymentTerm}
                        onChange={(e) => setSearchPaymentTerm(e.target.value)}
                        className="border px-2 py-1 rounded w-full"
                    />
                </div>
                <div>
                    <label className="block text-sm mb-1">Register Payment Term</label>
                    <input
                        type="text"
                        value={registerPaymentTerm}
                        onChange={(e) => setRegisterPaymentTerm(e.target.value)}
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

export default UAEEditor;
