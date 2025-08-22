import React, { useState, useEffect } from "react";
import { updateCountryDetails } from "../../helper/Helper";
import { toast } from "react-toastify";

const GCCOtherEditor = ({ countryData }) => {
    const [search, setSearch] = useState(countryData.search || 0);
    const [registration, setRegistration] = useState(countryData.registration || 0);
    const [total, setTotal] = useState(countryData.total || 0);
    const [timePeriod, setTimePeriod] = useState(countryData.timePeriod || "");
    const [saving, setSaving] = useState(false);

    // useEffect(() => {
    //     setTotal(search + registration); // Recalculate total dynamically
    // }, [search, registration]);

    useEffect(() => {
        const searchNum = parseFloat(search);
        const regNum = parseFloat(registration);
        setTotal((isNaN(searchNum) ? 0 : searchNum) + (isNaN(regNum) ? 0 : regNum));
    }, [search, registration]);

    const handleSave = async () => {
        setSaving(true);

        // const updatedData = {
        //     ...countryData,
        //     search,
        //     registration,
        //     total,
        //     timePeriod,
        // };

        const updatedData = {
            ...countryData,
            search: parseFloat(search) || 0,
            registration: parseFloat(registration) || 0,
            total: parseFloat(total) || 0,
            timePeriod: timePeriod || "",
        };

        try {
            await updateCountryDetails(countryData.countryName, updatedData);
            toast.success("GCC Flat data updated successfully!");
        } catch (error) {
            toast.error("Failed to update GCC Flat data.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="border bg-white p-4 rounded">
            <h2 className="text-lg font-semibold mb-4">
                {countryData.countryName} - GCC Flat Editor
            </h2>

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
                    <label className="block text-sm mb-1">Search (AED)</label>
                    <input
                        type="number"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onWheel={(e) => e.target.blur()}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
                <div>
                    <label className="block text-sm mb-1">Registration (AED)</label>
                    <input
                        type="number"
                        value={registration}
                        onChange={(e) => setRegistration(e.target.value)}
                        onWheel={(e) => e.target.blur()}
                        className="w-full border rounded px-3 py-2"
                    />
                </div>
                <div>
                    <label className="block text-sm mb-1">Total (AED)</label>
                    <input
                        type="number"
                        value={total}
                        onChange={(e) => setTotal(e.target.value)}
                        onWheel={(e) => e.target.blur()}
                        disabled
                        className="w-full border rounded bg-gray-100 px-3 py-2"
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

export default GCCOtherEditor;