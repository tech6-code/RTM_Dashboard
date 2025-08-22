// src/pages/TrademarkRegistration.jsx
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import Select from "react-select";
import { fetchTrademarkCountries, postTrademarkRegistration } from "../../helper/Helper";

const TrademarkRegistration = () => {
    const [formData, setFormData] = useState({
        companyName: "",
        date: "",
        trademarkType: "registration",
        trademarkNumber: "",
        classNumber: "",
        country: "",
    });

    // const [formData, setFormData] = useState({
    //     companyName: "",
    //     date: "",
    //     trademarkType: "registration",
    //     trademarkNumber: "",
    //     classNumber: "",
    //     countries: [], // <- add this
    // });

    const [countryList, setCountryList] = useState([]);

    useEffect(() => {
        const loadCountries = async () => {
            const countries = await fetchTrademarkCountries();
            setCountryList(countries);

            // try {
            //     const countries = await fetchTrademarkCountries();

            //     // Ensure countries is an array
            //     if (Array.isArray(countries)) {
            //         setCountryList(countries);
            //     } else {
            //         setCountryList([]); // fallback
            //         console.error("fetchTrademarkCountries did not return an array:", countries);
            //     }
            // } catch (error) {
            //     console.error("Error loading countries:", error);
            //     setCountryList([]);
            // }
        };

        loadCountries();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === "classNumber" ? Number(value) : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.trademarkNumber < 1 || formData.classNumber < 1) {
            toast.error("Class number and trademark number must be greater than 0");
            return;
        }

        console.log("Form submitted:", formData);

        // Api call
        try {
            const result = await postTrademarkRegistration(formData);

            // ✅ Create blob and download PDF
            const blob = new Blob([result.data], { type: "application/pdf" });
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = `trademark-registration-quotation-${Date.now()}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();

            toast.success("Quotation PDF downloaded!");

            // Clear form
            setFormData({
                companyName: "",
                date: "",
                trademarkType: "registration",
                trademarkNumber: "",
                classNumber: "",
                country: "",
            });
            // setFormData({
            //     companyName: "",
            //     date: "",
            //     trademarkType: "registration",
            //     trademarkNumber: "",
            //     classNumber: "",
            //     countries: [], // <- add this
            // })
        } catch (err) {
            toast.error("Failed to submit. Please try again.");
            console.error("Submission error:", err);
        }
    };

    return (
        <div className="p-4 sm:p-6 max-w-3xl mx-auto">
            <h1 className="text-2xl font-semibold mb-6">Quotation - Trademark Registration</h1>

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

                {/* Trademark Type */}
                {/* <div>
                    <label
                        htmlFor="trademarkType"
                        className="block mb-1 text-sm font-medium text-gray-700"
                    >
                        Trademark Type
                    </label>
                    <select
                        id="trademarkType"
                        name="trademarkType"
                        value={formData.trademarkType}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        <option value="">Select trademark type</option>
                        <option value="registration">Trademark Registration</option>
                    </select>
                </div> */}

                {/* Number of Trademark Required */}
                <div>
                    <label
                        htmlFor="trademarkNumber"
                        className="block mb-1 text-sm font-medium text-gray-700"
                    >
                        Number of Trademark Required
                    </label>
                    <input
                        type="text"
                        id="trademarkNumber"
                        name="trademarkNumber"
                        value={formData.trademarkNumber}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>

                {/* Number of Class Required */}
                <div>
                    <label
                        htmlFor="classNumber"
                        className="block mb-1 text-sm font-medium text-gray-700"
                    >
                        Number of Class Required
                    </label>
                    <input
                        type="text"
                        id="classNumber"
                        name="classNumber"
                        value={formData.classNumber}
                        onChange={handleChange}
                        required
                        className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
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
                        id="country"
                        name="country"
                        options={countryList.map((country) => ({
                            label: country,
                            value: country,
                        }))}
                        value={
                            formData.country
                                ? { label: formData.country, value: formData.country }
                                : null
                        }
                        onChange={(selected) =>
                            setFormData((prev) => ({ ...prev, country: selected?.value || "" }))
                        }
                        placeholder="Select one or type country"
                        className="react-select-container"
                        classNamePrefix="react-select"
                    /> 

                    { /* <Select
                        isMulti
                        id="countries"
                        name="countries"
                        options={countryList.map((country) => ({
                            label: country,
                            value: country,
                        }))}
                        value={formData.countries.map((country) => ({
                            label: country,
                            value: country,
                        }))}
                        onChange={(selectedOptions) =>
                            setFormData((prev) => ({
                                ...prev,
                                countries: selectedOptions.map((option) => option.value),
                            }))
                        }
                        placeholder="Select one or more countries"
                        className="react-select-container"
                        classNamePrefix="react-select"
                    /> */ }
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-md hover:bg-blue-700 transition-colors"
                >
                    Generate Quotation
                </button>
            </form>
        </div>
    );
};

export default TrademarkRegistration;
