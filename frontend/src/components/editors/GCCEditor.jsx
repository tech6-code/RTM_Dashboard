import React, { useState } from "react";
import { updateCountryDetails } from "../../helper/Helper";
import { toast } from "react-toastify";

const GCCEditor = ({ countryData }) => {
    const [countries, setCountries] = useState(countryData.values?.data || []);
    const [total, setTotal] = useState(countryData.values?.total || {});
    const [saving, setSaving] = useState(false);

    // Function to calculate Total AED for a country
    const calculateTotalAED = (searchAED, registrationFee) => {
        const search = Number(searchAED) || 0;
        const reg = Number(registrationFee) || 0;
        return search + reg;
    };

    // Update countries data and calculate totals
    const handleChange = (index, key, value) => {
        const updatedCountries = [...countries];
        // updatedCountries[index][key] = key.includes("AED") && value !== "" ? Number(value) : value;

        if (key.includes("AED")) {
            const parsed = parseFloat(value);
            updatedCountries[index][key] = isNaN(parsed) ? "" : parsed;
        } else {
            updatedCountries[index][key] = value;
        }

        // Calculate and update Total AED for the specific country
        if (key === "Search AED" || key === "Registration fee in AED") {
            const searchAED = updatedCountries[index]["Search AED"] ?? 0;
            const registrationFee = updatedCountries[index]["Registration fee in AED"] ?? 0;
            updatedCountries[index]["Total AED"] = calculateTotalAED(searchAED, registrationFee);
        }

        // Update countries state
        setCountries(updatedCountries);

        // Recalculate the totals for the Total Summary
        const totalSearchAED = updatedCountries.reduce(
            (acc, item) => acc + (item["Search AED"] || 0),
            0
        );
        const totalRegistrationFee = updatedCountries.reduce(
            (acc, item) => acc + (item["Registration fee in AED"] || 0),
            0
        );
        const totalTotalAED = updatedCountries.reduce(
            (acc, item) => acc + (item["Total AED"] || 0),
            0
        );

        // Update the total state with the new summed values
        // setTotal((prevTotal) => ({
        //     ...prevTotal,
        //     "Search AED": totalSearchAED,
        //     "Registration fee in AED": totalRegistrationFee,
        //     "Total AED": totalTotalAED,
        // }));
        setTotal({
            "Search AED": totalSearchAED,
            "Registration fee in AED": totalRegistrationFee,
            "Total AED": totalTotalAED,
        });
    };

    const handleSave = async () => {
        setSaving(true);

        const sanitizedCountries = countries.map((item) => ({
            ...item,
            "Search AED": Number(item["Search AED"]) || 0,
            "Registration fee in AED": Number(item["Registration fee in AED"]) || 0,
            "Total AED": Number(item["Total AED"]) || 0,
        }));

        const updatedData = {
            ...countryData,
            values: {
                // data: countries,
                data: sanitizedCountries,
                // total: total,
                total: {
                    "Search AED": Number(total["Search AED"]) || 0,
                    "Registration fee in AED": Number(total["Registration fee in AED"]) || 0,
                    "Total AED": Number(total["Total AED"]) || 0,
                },
            },
        };

        try {
            await updateCountryDetails(countryData.countryName, updatedData);
            toast.success("GCC data updated successfully!");
        } catch (error) {
            toast.error("Failed to update GCC data.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="border bg-white p-4 rounded">
            <h2 className="text-lg font-semibold mb-4">
                {countryData.countryName} - GCC Editor
            </h2>

            {/* Metadata Section */}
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

            {/* Country Entries */}
            <h3 className="font-medium mt-6 mb-2">Country Breakdown</h3>
            {countries.map((item, index) => (
                <div key={index} className="grid grid-cols-5 gap-4 mb-4 pb-2 pt-2">
                    <div>
                        <label className="block text-sm mb-1">Country</label>
                        <input
                            type="text"
                            value={item["Country"]}
                            onChange={(e) => handleChange(index, "Country", e.target.value)}
                            className="border px-2 py-1 rounded w-full"
                        />
                    </div>
                    <div>
                        <label className="block text-sm mb-1">Search AED</label>
                        <input
                            type="number"
                            value={item["Search AED"] ?? ""}
                            onChange={(e) => handleChange(index, "Search AED", e.target.value)}
                            onWheel={(e) => e.target.blur()}
                            className="border px-2 py-1 rounded w-full"
                        />
                    </div>
                    <div>
                        <label className="block text-sm mb-1">Registration Fee (AED)</label>
                        <input
                            type="number"
                            value={item["Registration fee in AED"]}
                            onChange={(e) => handleChange(index, "Registration fee in AED", e.target.value)}
                            onWheel={(e) => e.target.blur()}
                            className="border px-2 py-1 rounded w-full"
                        />
                    </div>
                    <div>
                        <label className="block text-sm mb-1">Total AED</label>
                        <input
                            type="number"
                            value={item["Total AED"]}
                            disabled
                            className="border px-2 py-1 rounded bg-gray-100 w-full"
                        />
                    </div>
                    <div>
                        <label className="block text-sm mb-1">Time Period</label>
                        <input
                            type="text"
                            value={item["Time months"]}
                            onChange={(e) => handleChange(index, "Time months", e.target.value)}
                            className="border px-2 py-1 rounded w-full"
                        />
                    </div>
                </div>
            ))}

            {/* Total Section */}
            <h3 className="font-medium mt-6 mb-2">Total Summary</h3>
            <div className="grid grid-cols-3 gap-4 mb-6">
                <div>
                    <label className="block text-sm mb-1">Search AED</label>
                    <input
                        type="number"
                        value={total["Search AED"] ?? ""}
                        disabled
                        className="border px-2 py-1 rounded bg-gray-100 w-full"
                    />
                </div>
                <div>
                    <label className="block text-sm mb-1">Registration Fee in AED</label>
                    <input
                        type="number"
                        value={total["Registration fee in AED"] ?? ""}
                        disabled
                        className="border px-2 py-1 rounded bg-gray-100 w-full"
                    />
                </div>
                <div>
                    <label className="block text-sm mb-1">Total AED</label>
                    <input
                        type="number"
                        value={total["Total AED"] ?? ""}
                        disabled
                        className="border px-2 py-1 rounded bg-gray-100 w-full"
                    />
                </div>
            </div>

            {/* Save Button */}
            <button
                className="bg-blue-600 text-white px-4 py-2 rounded"
                onClick={handleSave}
                disabled={saving}
            >
                {saving ? "Saving..." : "Save"}
            </button>
        </div>
    );
};

export default GCCEditor;
