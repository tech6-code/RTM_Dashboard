// src/pages/TrademarkRegistration.jsx
import React, { useState, useEffect, useRef } from "react";
import { toast } from "react-toastify";
import Select from 'react-select';
import { fetchTrademarkCountries, fetchTrademarkClasses, postSearchProposal } from "../../helper/Helper";

const SearchProposal = () => {
    const [formData, setFormData] = useState({
        companyName: "",
        applicantName: "",
        brandLogo: null,
        brandName: "",
        date: "",
        trademarkClasses: "",
        country: "",
        businessActivities: "",
        address: ""
    });

    const [countryList, setCountryList] = useState([]);
    const [classList, setClassList] = useState([]);
    const [selectedClassDescription, setSelectedClassDescription] = useState("");

    const fileInputRef = useRef(null);

    const countryOptions = countryList.map((country) => ({
        label: country,
        value: country,
    }));

    const classOptions = classList.map((cls) => ({
        label: cls.className,
        value: cls.className,
    }));


    useEffect(() => {
        const loadCountriesAndClasses = async () => {
            const countries = await fetchTrademarkCountries();
            const classes = await fetchTrademarkClasses();

            // ✅ Normalize and deduplicate countries
            const cleaned = [...new Set(
                countries.map((name) =>
                    name.includes("UAE") ? "UAE" : name
                )
            )];

            setCountryList(cleaned);
            setClassList(classes);
        };

        loadCountriesAndClasses();
    }, []);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (name === "trademarkClasses") {
            const selected = classList.find(c => c.className === value);
            setSelectedClassDescription(selected ? selected.classDescription : "");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log("Form submitted:", formData);

        // Convert plain object to FormData
        const submissionData = new FormData();
        for (const key in formData) {
            submissionData.append(key, formData[key]);
        }

        // Api call
        try {
            const result = await postSearchProposal(submissionData);

            // ✅ Create blob and download PDF
            const blob = new Blob([result.data], { type: "application/pdf" });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = `search-proposal-${Date.now()}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();

            toast.success("Search Proposal PDF downloaded!");

            // Clear form
            setFormData({
                companyName: "",
                applicantName: "",
                brandLogo: null,
                brandName: "",
                date: "",
                trademarkClasses: "",
                country: "",
                businessActivities: "",
                address: ""
            });

            setSelectedClassDescription("");

            // Clear the file input UI manually:
            if (fileInputRef.current) {
                fileInputRef.current.value = null;
            }
        } catch (err) {
            toast.error("Failed to submit. Please try again.");
            console.error("Submission error:", err);
        }
    };

    return (
        <div className="p-4 sm:p-6 max-w-3xl mx-auto">
            <h1 className="text-2xl font-semibold mb-6">Search Proposal</h1>

            <form
                onSubmit={handleSubmit}
                className="space-y-6 bg-white p-6 rounded-md shadow border border-gray-200"
            >
                {/* Company Name */}
                <div>
                    <label
                        htmlFor="companyName"
                        className="block mb-1 text-sm font-medium text-gray-700"
                    >
                        Company Name
                    </label>
                    <input
                        type="text"
                        id="companyName"
                        name="companyName"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Enter company name"
                        required
                        className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Applicant Name */}
                <div>
                    <label
                        htmlFor="applicantName"
                        className="block mb-1 text-sm font-medium text-gray-700"
                    >
                        Applicant Name
                    </label>
                    <input
                        type="text"
                        id="applicantName"
                        name="applicantName"
                        value={formData.applicantName}
                        onChange={handleChange}
                        placeholder="Enter applicant name"
                        className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Date */}
                <div>
                    <label
                        htmlFor="date"
                        className="block mb-1 text-sm font-medium text-gray-700"
                    >
                        Date
                    </label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Brand Name */}
                <div>
                    <label
                        htmlFor="brandName"
                        className="block mb-1 text-sm font-medium text-gray-700"
                    >
                        Brand Name
                    </label>
                    <input
                        type="text"
                        id="brandName"
                        name="brandName"
                        value={formData.brandName}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Brand Logo */}
                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Brand Logo</label>

                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                        {/* Choose File Button */}
                        <label
                            htmlFor="brandLogo"
                            className="inline-block cursor-pointer bg-blue-600 text-white py-2 px-5 rounded-md text-sm font-medium hover:bg-blue-700 transition duration-200"
                        >
                            Choose File
                        </label>

                        {/* Hidden Input */}
                        <input
                            type="file"
                            id="brandLogo"
                            name="brandLogo"
                            accept="image/*,application/pdf"
                            ref={fileInputRef}
                            onChange={(e) => {
                                const file = e.target.files?.[0] || null;
                                setFormData((prev) => ({ ...prev, brandLogo: file }));
                            }}
                            className="hidden"
                        />

                        {/* Display File Name */}
                        {formData.brandLogo && (
                            <span className="text-sm text-gray-700 truncate max-w-xs">
                                {formData.brandLogo.name}
                            </span>
                        )}
                    </div>
                </div>

                {/* Country */}
                <div>
                    <label
                        htmlFor="country"
                        className="block mb-1 text-sm font-medium text-gray-700"
                    >
                        Country
                    </label>
                    {/* <select
                        id="country"
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">Select country</option>
                        {countryList.map((country, index) => (
                            <option key={index} value={country}>
                                {country}
                            </option>
                        ))}
                    </select> */}
                    <Select
                        options={countryOptions}
                        value={formData.country ? { label: formData.country, value: formData.country } : null}
                        onChange={(selectedOption) =>
                            setFormData((prev) => ({ ...prev, country: selectedOption.value }))
                        }
                        placeholder="Select country"
                        className="react-select-container"
                        classNamePrefix="react-select"
                    />
                </div>

                {/* Trademark Classes */}
                {/* <div>
                    <label
                        htmlFor="trademarkClasses"
                        className="block mb-1 text-sm font-medium text-gray-700"
                    >
                        Trademark Classes
                    </label>
                    <select
                        id="trademarkClasses"
                        name="trademarkClasses"
                        value={formData.trademarkClasses}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">Select Trademark Class</option>
                        {classList.map((cls, idx) => (
                            <option key={idx} value={cls.className}>
                                {cls.className}
                            </option>
                        ))}
                    </select>

                    {selectedClassDescription && (
                        <div className="mt-4 p-4 rounded-md bg-blue-50 border border-blue-200 shadow-sm transition-all duration-300 ease-in-out">
                            <h4 className="text-blue-700 font-semibold text-sm mb-1 flex items-center gap-1">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4 text-blue-600"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M12 20c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z" />
                                </svg>
                                Class Description
                            </h4>
                            <p className="text-sm text-gray-700">{selectedClassDescription}</p>
                        </div>
                    )}
                </div> */}
                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700">Trademark Classes</label>
                    <Select
                        options={classOptions}
                        value={
                            formData.trademarkClasses
                                ? { label: formData.trademarkClasses, value: formData.trademarkClasses }
                                : null
                        }
                        onChange={(selectedOption) => {
                            setFormData((prev) => ({ ...prev, trademarkClasses: selectedOption.value }));
                            const selected = classList.find(c => c.className === selectedOption.value);
                            setSelectedClassDescription(selected ? selected.classDescription : "");
                        }}
                        placeholder="Select trademark class"
                        className="react-select-container"
                        classNamePrefix="react-select"
                    />

                    {selectedClassDescription && (
                        <div className="mt-4 p-4 rounded-md bg-blue-50 border border-blue-200 shadow-sm transition-all duration-300 ease-in-out">
                            <h4 className="text-blue-700 font-semibold text-sm mb-1 flex items-center gap-1">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="h-4 w-4 text-blue-600"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M13 16h-1v-4h-1m1-4h.01M12 20c4.418 0 8-3.582 8-8s-3.582-8-8-8-8 3.582-8 8 3.582 8 8 8z"
                                    />
                                </svg>
                                Class Description
                            </h4>
                            <p className="text-sm text-gray-700">{selectedClassDescription}</p>
                        </div>
                    )}
                </div>


                {/* Business activities/products */}
                <div>
                    <label
                        htmlFor="businessActivities"
                        className="block mb-1 text-sm font-medium text-gray-700"
                    >
                        Busines Activities / Products
                    </label>
                    <input
                        type="text"
                        id="businessActivities"
                        name="businessActivities"
                        value={formData.businessActivities}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Address */}
                <div>
                    <label
                        htmlFor="address"
                        className="block mb-1 text-sm font-medium text-gray-700"
                    >
                        Address
                    </label>
                    <input
                        type="text"
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-md hover:bg-blue-700 transition-colors"
                >
                    Generate Search Proposal
                </button>
            </form>
        </div>
    );
};

export default SearchProposal;
