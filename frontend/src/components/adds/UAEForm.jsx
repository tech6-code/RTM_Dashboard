import React, { useState } from "react";
import { addTrademarkRegistrationCountry } from "../../helper/Helper";
import { toast } from "react-toastify";

const UAEForm = ({ structureType }) => {
    const [countryName, setCountryName] = useState("");
    const [search, setSearch] = useState([
        { label: "Trademark Search", fee: "0" },
        { label: "Professional fee", fee: "0" },
        { timePeriod: "" }
    ]);
    const [registration, setRegistration] = useState([
        { label: "Trademark Application", fee: "0" },
        { label: "Gazette Publication", fee: "0" },
        { label: "Trademark Certification", fee: "0" },
        { label: "Professional Fee", fee: "0" },
        { timePeriod: "" }
    ]);
    // const [searchPaymentTerm, setSearchPaymentTerm] = useState(0);
    const [searchPaymentTerm, setSearchPaymentTerm] = useState("0");
    // const [registerPaymentTerm, setRegisterPaymentTerm] = useState(0);
    const [registerPaymentTerm, setRegisterPaymentTerm] = useState("0");
    const [saving, setSaving] = useState(false);

    const sanitizeFee = (fee) => {
        const parsed = parseFloat(fee);
        return isNaN(parsed) ? 0 : parsed;
    };

    const calculateTotal = () => {
        // const searchFees = search
        //     .filter((item) => item.fee !== undefined)
        //     .reduce((sum, item) => sum + Number(item.fee), 0);
        const regFees = registration
            .filter((item) => item.fee !== undefined)
            // .reduce((sum, item) => sum + Number(item.fee), 0);
            .reduce((sum, item) => sum + sanitizeFee(item.fee), 0);
        // return searchFees + regFees;
        return regFees;
    };

    const handleSubmit = async () => {
        setSaving(true);

        const sanitizedSearch = search.map((item) =>
            "fee" in item
                ? { ...item, fee: sanitizeFee(item.fee) }
                : { ...item }
        );

        const sanitizedRegistration = registration.map((item) =>
            "fee" in item
                ? { ...item, fee: sanitizeFee(item.fee) }
                : { ...item }
        );

        const total = calculateTotal();

        // const payload = {
        //     countryName,
        //     structureType,
        //     search,
        //     registration,
        //     total,
        //     searchPaymentTerm,
        //     registerPaymentTerm
        // };

        const payload = {
            countryName,
            structureType,
            search: sanitizedSearch,
            registration: sanitizedRegistration,
            total,
            searchPaymentTerm: sanitizeFee(searchPaymentTerm),
            registerPaymentTerm: sanitizeFee(registerPaymentTerm),
        };

        console.log(payload);

        try {
            await addTrademarkRegistrationCountry(payload);
            toast.success("Country added successfully");

            // reset form
            setCountryName("");
            setSearch([
                { label: "Trademark Search", fee: "0" },
                { label: "Professional fee", fee: "0" },
                { timePeriod: "" },
            ]);
            setRegistration([
                { label: "Trademark Application", fee: "0" },
                { label: "Gazette Publication", fee: "0" },
                { label: "Trademark Certification", fee: "0" },
                { label: "Professional Fee", fee: "0" },
                { timePeriod: "" },
            ]);
            setSearchPaymentTerm("0");
            setRegisterPaymentTerm("0");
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
                <label className="font-semibold mb-2 block">Search Section</label>
                {search.map((item, idx) => (
                    <div key={idx} className="mb-2 flex gap-2">
                        {"label" in item && (
                            <>
                                <input
                                    type="text"
                                    value={item.label}
                                    onChange={(e) => {
                                        const newSearch = [...search];
                                        newSearch[idx].label = e.target.value;
                                        setSearch(newSearch);
                                    }}
                                    className="flex-1 border px-3 py-2 rounded"
                                    placeholder="Label"
                                />
                                <input
                                    type="number"
                                    value={item.fee}
                                    onChange={(e) => {
                                        const newSearch = [...search];
                                        newSearch[idx].fee = e.target.value;
                                        setSearch(newSearch);
                                    }}
                                    onWheel={(e) => e.target.blur()}
                                    className="w-32 border px-3 py-2 rounded"
                                    placeholder="Fee"
                                />
                            </>
                        )}
                        {"timePeriod" in item && (
                            <input
                                type="text"
                                value={item.timePeriod}
                                onChange={(e) => {
                                    const newSearch = [...search];
                                    newSearch[idx].timePeriod = e.target.value;
                                    setSearch(newSearch);
                                }}
                                className="flex-1 border px-3 py-2 rounded"
                                placeholder="Time Period"
                            />
                        )}
                    </div>
                ))}
            </div>

            <div className="mb-4">
                <label className="font-semibold mb-2 block">Registration Section</label>
                {registration.map((item, idx) => (
                    <div key={idx} className="mb-2 flex gap-2">
                        {"label" in item && (
                            <>
                                <input
                                    type="text"
                                    value={item.label}
                                    onChange={(e) => {
                                        const newReg = [...registration];
                                        newReg[idx].label = e.target.value;
                                        setRegistration(newReg);
                                    }}
                                    className="flex-1 border px-3 py-2 rounded"
                                    placeholder="Label"
                                />
                                <input
                                    type="number"
                                    value={item.fee}
                                    onChange={(e) => {
                                        const newReg = [...registration];
                                        newReg[idx].fee = e.target.value;
                                        setRegistration(newReg);
                                    }}
                                    onWheel={(e) => e.target.blur()}
                                    className="w-32 border px-3 py-2 rounded"
                                    placeholder="Fee"
                                />
                            </>
                        )}
                        {"timePeriod" in item && (
                            <input
                                type="text"
                                value={item.timePeriod}
                                onChange={(e) => {
                                    const newReg = [...registration];
                                    newReg[idx].timePeriod = e.target.value;
                                    setRegistration(newReg);
                                }}
                                className="flex-1 border px-3 py-2 rounded"
                                placeholder="Time Period"
                            />
                        )}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                    <label className="block mb-1">Search Payment Term (AED)</label>
                    <input
                        type="number"
                        value={searchPaymentTerm}
                        onChange={(e) => setSearchPaymentTerm(e.target.value)}
                        onWheel={(e) => e.target.blur()}
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>
                <div>
                    <label className="block mb-1">Register Payment Term (AED)</label>
                    <input
                        type="number"
                        value={registerPaymentTerm}
                        onChange={(e) => setRegisterPaymentTerm(e.target.value)}
                        onWheel={(e) => e.target.blur()}
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>
            </div>

            <div className="mb-4">
                <label className="block mb-1 font-semibold">Total Fee: {calculateTotal()} AED</label>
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

export default UAEForm;
