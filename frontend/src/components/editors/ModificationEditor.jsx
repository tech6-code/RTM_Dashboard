import React, { useState, useEffect } from "react";
import { updateModificationCountryDetails } from "../../helper/Helper";
import { toast } from "react-toastify";

const ModificationEditor = ({ countryData }) => {
    const [priceBreakdown, setPriceBreakdown] = useState([]);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        // if (countryData?.priceBreakdown) {
        //     setPriceBreakdown(countryData.priceBreakdown);
        // }

        if (countryData?.priceBreakdown) {
            const initial = countryData.priceBreakdown.map((item) => ({
                ...item,
                // fee: item.fee?.toString() || "",
                fee: typeof item.fee === "number" ? item.fee.toString() : "",
                timeFrame: item.timeFrame || "",
            }));
            setPriceBreakdown(initial);
        }
    }, [countryData]);

    const handleFeeChange = (index, newFee) => {
        const updated = [...priceBreakdown];
        updated[index].fee = newFee;
        setPriceBreakdown(updated);
    };

    const handleLabelChange = (index, newLabel) => {
        const updated = [...priceBreakdown];
        updated[index].label = newLabel;
        setPriceBreakdown(updated);
    };

    const handleTimeChange = (index, field, value) => {
        const updated = [...priceBreakdown];
        updated[index][field] = value;
        setPriceBreakdown(updated);
    };

    const handleSave = async () => {
        setSaving(true);

        // Sanitize fee values
        const sanitizedBreakdown = priceBreakdown.map((item) => ({
            ...item,
            fee: isNaN(parseFloat(item.fee)) ? 0 : parseFloat(item.fee),
            timeFrame: item.timeFrame || "",
        }));

        const updatedData = {
            ...countryData,
            // priceBreakdown,
            priceBreakdown: sanitizedBreakdown,
        };

        try {
            await updateModificationCountryDetails(
                countryData.countryName,
                updatedData
            );
            toast.success("Data updated successfully!");
        } catch (error) {
            toast.error("Failed to update data.");
        } finally {
            setSaving(false);
        }
    };

    if (!countryData) {
        return <p>Loading country data...</p>;
    }

    return (
        <div className="border bg-white p-4 rounded">
            <h2 className="text-lg font-semibold mb-4">
                {countryData.countryName} - Modification Editor
            </h2>

            <div className="mb-6">
                <label className="block text-sm mb-1">Country Name</label>
                <input
                    type="text"
                    value={countryData.countryName}
                    disabled
                    className="w-full border rounded px-3 py-2 bg-gray-100"
                />
            </div>

            {/* Price Breakdown Section */}
            <div className="mb-6">
                <h3 className="text-md font-medium mb-2">Price Breakdown</h3>
                {priceBreakdown.map((item, index) => (
                    <div
                        key={index}
                        className="grid grid-cols-2 gap-4 mb-3 items-center"
                    >
                        <input
                            type="text"
                            value={item.label}
                            onChange={(e) =>
                                handleLabelChange(index, e.target.value)
                            }
                            placeholder="Label"
                            className="w-full border rounded px-3 py-2"
                        />
                        <input
                            type="number"
                            value={item.fee}
                            onChange={(e) =>
                                handleFeeChange(index, e.target.value)
                            }
                            onWheel={(e) => e.target.blur()}
                            placeholder="Fee (AED)"
                            className="w-full border rounded px-3 py-2"
                        />
                        <input
                            type="text"
                            value={item.timeFrame}
                            onChange={(e) =>
                                handleTimeChange(index, "timeFrame", e.target.value)
                            }
                            placeholder="Time Frame"
                            className="w-full border rounded px-3 py-2"
                        />
                    </div>
                ))}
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

export default ModificationEditor;
