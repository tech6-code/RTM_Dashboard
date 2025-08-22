// src/components/CountrySelector.jsx
import React from "react";
import Select from "react-select";

const CountrySelector = ({ countries, selectedCountry, onSelect }) => {
    const options = countries.map((country) => ({
        label: country,
        value: country,
    }));

    const selectedOption = selectedCountry
        ? { label: selectedCountry, value: selectedCountry }
        : null;

    return (
        <div className="mb-6">
            <label className="block text-sm font-medium mb-2">Select Country</label>
            {/* <select
                onChange={(e) => onSelect(e.target.value)}
                className="w-full border rounded px-4 py-2"
            >
                <option value="">-- Choose Country --</option>
                {countries.map((name, index) => (
                    <option key={index} value={name}>
                        {name}
                    </option>
                ))}
            </select> */}

            <Select
                id="country"
                name="country"
                options={options}
                value={selectedOption}
                onChange={(selected) => onSelect(selected?.value || "")}
                placeholder="Select or type country"
                className="react-select-container"
                classNamePrefix="react-select"
                isClearable
            />
        </div>
    );
};

export default CountrySelector;
