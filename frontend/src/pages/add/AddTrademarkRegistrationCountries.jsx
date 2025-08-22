import React, { useState } from "react";

// Imports
import UAEForm from "../../components/adds/UAEForm";
import SimpleForm from "../../components/adds/SimpleForm";

const AddTrademarkRegistrationCountries = () => {
    const [structureType, setStructureType] = useState("");

    const renderForm = () => {
        switch (structureType) {
            case "uae":
                return <UAEForm structureType={structureType} />;
            case "simple":
                return <SimpleForm />;
            // Add more forms based on your structure types
            default:
                return null;
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-4">Add New Countries in Trademark Registration</h1>

            <div className="mb-4">
                <label className="block mb-1 font-medium">Select Structure Type</label>
                <select
                    value={structureType}
                    onChange={(e) => setStructureType(e.target.value)}
                    className="border px-3 py-2 rounded w-full"
                >
                    <option value="">-- Select Structure Type --</option>
                    <option value="uae">UAE</option>
                    {/* <option value="ksa">KSA</option>
                    <option value="gcc_grouped">GCC Grouped</option>
                    <option value="gcc_flat">GCC Flat</option>
                    <option value="usa">USA</option> */}
                    <option value="simple">Simple</option>
                </select>
            </div>

            {/* Dynamic Form */}
            {renderForm()}
        </div>
    );
};

export default AddTrademarkRegistrationCountries;
