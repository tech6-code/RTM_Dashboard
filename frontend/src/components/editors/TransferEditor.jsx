import React, { useState, useEffect } from "react";
import { updateTransferCountryDetails } from "../../helper/Helper";
import { toast } from "react-toastify";

const TransferEditor = ({ countryData }) => {
    const [fees, setFees] = useState([]);
    const [saving, setSaving] = useState(false);

    // useEffect(() => {
    //     if (countryData?.fees) {
    //         setFees(countryData.fees);
    //     }
    // }, [countryData]);

    useEffect(() => {
        if (countryData?.fees) {
            const initial = countryData.fees.map((item) => ({
                ...item,
                amount: item.amount?.toString() || "",
            }));
            setFees(initial);
        }
    }, [countryData]);

    const handleSubjectChange = (index, newSubject) => {
        const updated = [...fees];
        updated[index].subject = newSubject;
        setFees(updated);
    };

    const handleAmountChange = (index, newAmount) => {
        const updated = [...fees];
        updated[index].amount = newAmount;
        setFees(updated);
    };

    const handleTimelineChange = (index, newTimeline) => {
        const updated = [...fees];
        updated[index].timeline = newTimeline;
        setFees(updated);
    };

    const calculateTotal = () => {
        return fees.reduce((sum, fee) => {
            const amount = parseFloat(fee.amount);
            return sum + (isNaN(amount) ? 0 : amount);
        }, 0);
    };

    const handleSave = async () => {
        // const total = fees.reduce((sum, fee) => sum + (fee.amount || 0), 0);

        const sanitizedFees = fees.map((fee) => ({
            ...fee,
            amount: isNaN(parseFloat(fee.amount)) ? 0 : parseFloat(fee.amount),
        }));

        const total = sanitizedFees.reduce((sum, fee) => sum + fee.amount, 0);

        const updatedData = {
            ...countryData,
            // fees,
            fees: sanitizedFees,
            total,
        };

        setSaving(true);
        try {
            await updateTransferCountryDetails(countryData.countryName, updatedData);
            toast.success("Data updated successfully!");
        } catch (error) {
            toast.error("Failed to update data.");
        } finally {
            setSaving(false);
        }
    };

    if (!countryData) return <p>Loading country data...</p>;

    return (
        <div className="border bg-white p-4 rounded">
            <h2 className="text-lg font-semibold mb-4">
                {countryData.countryName} - Transfer Editor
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

            {/* Fee Breakdown */}
            <div className="mb-6">
                <h3 className="text-md font-medium mb-2">Fee Details</h3>
                {fees.map((item, index) => (
                    <div key={index} className="grid grid-cols-3 gap-4 mb-3 items-center">
                        <input
                            type="text"
                            value={item.subject}
                            onChange={(e) => handleSubjectChange(index, e.target.value)}
                            placeholder="Subject"
                            className="w-full border rounded px-3 py-2"
                            disabled={saving}
                        />
                        <input
                            type="number"
                            value={item.amount}
                            onChange={(e) => handleAmountChange(index, e.target.value)}
                            onWheel={(e) => e.target.blur()}
                            placeholder="Amount (AED)"
                            className="w-full border rounded px-3 py-2"
                            disabled={saving}
                        />
                        <input
                            type="text"
                            value={item.timeline || ""}
                            onChange={(e) => handleTimelineChange(index, e.target.value)}
                            placeholder="Timeline"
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
                    // value={fees.reduce((sum, fee) => sum + (fee.amount || 0), 0)}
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

export default TransferEditor;
