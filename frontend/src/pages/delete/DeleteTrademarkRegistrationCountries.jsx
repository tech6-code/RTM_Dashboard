import React, { useEffect, useState } from "react";
import { Trash, Search } from "lucide-react";
import { toast } from "react-toastify";
import { fetchTrademarkCountries, deleteTrademarkCountry } from "../../helper/Helper";

const DeleteTrademarkRegistrationCountries = () => {
    const [countryList, setCountryList] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const loadCountries = async () => {
            const countries = await fetchTrademarkCountries();
            setCountryList(countries);
        };

        loadCountries();
    }, []);

    const filteredCountries = countryList.filter((country) =>
        country.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDelete = async (countryName) => {
        if (!window.confirm(`Are you sure you want to delete "${countryName}"?`)) return;

        try {
            await deleteTrademarkCountry(countryName);

            toast.success(`${countryName} deleted successfully`);

            // Remove from UI
            setCountryList((prev) => prev.filter((c) => c !== countryName));
        } catch (err) {
            toast.error("Failed to delete country. Please try again.");
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-6 py-10">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Manage Trademark Registration Countries
                </h1>
                <p className="text-gray-600">
                    Search and delete trademark registration countries below.
                </p>
            </div>

            <div className="mb-6 relative w-full max-w-md">
                {/* Search Icon */}
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />

                {/* Input Field */}
                <input
                    type="text"
                    placeholder="Search country..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                />
            </div>

            <div className="overflow-x-auto bg-white rounded-xl shadow ring-1 ring-gray-200">
                <table className="min-w-full text-sm text-left">
                    <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-4 font-medium text-gray-700">Index</th>
                            <th className="px-6 py-4 font-medium text-gray-700">Country Name</th>
                            <th className="px-6 py-4 font-medium text-gray-700">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredCountries.length > 0 ? (
                            filteredCountries.map((country, index) => (
                                <tr
                                    key={index}
                                    className="border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer duration-200"
                                >
                                    <td className="px-6 py-4 text-gray-800">{index + 1}</td>
                                    <td className="px-6 py-4 text-gray-900 font-semibold">{country}</td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => handleDelete(country)}
                                            className="inline-flex items-center px-3 py-1.5 bg-red-100 cursor-pointer text-red-600 rounded-md hover:bg-red-200 transition duration-150"
                                        >
                                            <Trash size={16} className="mr-2" />
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="3" className="px-6 py-6 text-center text-gray-500 italic">
                                    No countries found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DeleteTrademarkRegistrationCountries;
