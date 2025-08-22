import React, { useState, useEffect } from "react";
import { updateRenewalCountryDetails } from "../../helper/Helper";
import { toast } from "react-toastify";

const RenewalEditor = ({ countryData }) => {
    const [priceBreakdown, setPriceBreakdown] = useState([]);
    const [saving, setSaving] = useState(false);

    // useEffect(() => {
    //     if (countryData?.priceBreakdown) {
    //         setPriceBreakdown(countryData.priceBreakdown);
    //     }
    // }, [countryData]);

    useEffect(() => {
        if (countryData?.priceBreakdown) {
            const initial = countryData.priceBreakdown.map((item) => ({
                ...item,
                fee: item.fee?.toString() || "",
            }));
            setPriceBreakdown(initial);
        }
    }, [countryData]);

    const handleLabelChange = (index, newLabel) => {
        const updated = [...priceBreakdown];
        updated[index].label = newLabel;
        setPriceBreakdown(updated);
    };

    const handleFeeChange = (index, newFee) => {
        const updated = [...priceBreakdown];
        updated[index].fee = newFee;
        setPriceBreakdown(updated);
    };

    const handleTimeFrameChange = (index, newTimeFrame) => {
        const updated = [...priceBreakdown];
        updated[index].timeFrame = newTimeFrame;
        setPriceBreakdown(updated);
    };

    const calculateTotal = () => {
        return priceBreakdown.reduce((sum, item) => {
            const fee = parseFloat(item.fee);
            return sum + (isNaN(fee) ? 0 : fee);
        }, 0);
    };

    const handleSave = async () => {
        // const total = priceBreakdown.reduce((sum, item) => sum + (item.fee || 0), 0);

        const sanitizedBreakdown = priceBreakdown.map((item) => ({
            ...item,
            fee: isNaN(parseFloat(item.fee)) ? 0 : parseFloat(item.fee),
        }));

        const total = sanitizedBreakdown.reduce((sum, item) => sum + item.fee, 0);

        const updatedData = {
            ...countryData,
            // priceBreakdown,
            priceBreakdown: sanitizedBreakdown,
            total,
        };

        setSaving(true);
        try {
            await updateRenewalCountryDetails(countryData.countryName, updatedData);
            toast.success("Renewal data updated successfully!");
        } catch (error) {
            toast.error("Failed to update renewal data.");
        } finally {
            setSaving(false);
        }
    };

    if (!countryData) return <p>Loading country data...</p>;

    return (
        <div className="border bg-white p-4 rounded">
            <h2 className="text-lg font-semibold mb-4">
                {countryData.countryName} - Renewal Editor
            </h2>

            {/* Country Name */}
            <div className="mb-6">
                <label className="block text-sm mb-1">Country Name</label>
                <input
                    type="text"
                    value={countryData.countryName}
                    disabled
                    className="w-full border rounded px-3 py-2 bg-gray-100"
                />
            </div>

            {/* Breakdown List */}
            <div className="mb-6">
                <h3 className="text-md font-medium mb-2">Price Breakdown</h3>
                {priceBreakdown.map((item, index) => (
                    <div key={index} className="grid grid-cols-3 gap-4 mb-3 items-center">
                        <input
                            type="text"
                            value={item.label}
                            onChange={(e) => handleLabelChange(index, e.target.value)}
                            placeholder="Label"
                            className="w-full border rounded px-3 py-2"
                            disabled={saving}
                        />
                        <input
                            type="number"
                            value={item.fee}
                            onChange={(e) => handleFeeChange(index, e.target.value)}
                            onWheel={(e) => e.target.blur()}
                            placeholder="Fee (AED)"
                            className="w-full border rounded px-3 py-2"
                            disabled={saving}
                        />
                        <input
                            type="text"
                            value={item.timeFrame || ""}
                            onChange={(e) => handleTimeFrameChange(index, e.target.value)}
                            placeholder="Time Frame"
                            className="w-full border rounded px-3 py-2"
                            disabled={saving}
                        />
                    </div>
                ))}
            </div>

            {/* Total */}
            <div className="mb-4">
                <label className="block text-sm mb-1">Total (AED)</label>
                <input
                    type="text"
                    // value={priceBreakdown.reduce((sum, item) => sum + (item.fee || 0), 0)}
                    value={calculateTotal()}
                    disabled
                    className="w-full border rounded px-3 py-2 bg-gray-100 font-semibold"
                />
            </div>

            {/* Save Button */}
            <button
                onClick={handleSave}
                disabled={saving}
                className={`bg-blue-600 text-white px-4 py-2 rounded ${saving && "opacity-50"}`}
            >
                {saving ? "Saving..." : "Save"}
            </button>
        </div>
    );
};

export default RenewalEditor;
