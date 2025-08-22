import React, { useState, useEffect } from 'react';
import { fetchTrademarkTransferCountries, fetchTrademarkTransferCountryDetails } from '../../helper/Helper';

// Components
import CountrySelector from "../../components/CountrySelector";
import TransferEditor from '../../components/editors/TransferEditor';

const TrademarkTransferEditor = () => {
    const [countryList, setCountryList] = useState([]);
    const [selectedCountryName, setSelectedCountryName] = useState("");
    const [selectedCountryData, setSelectedCountryData] = useState(null);

    // Fetch country list on mount
    useEffect(() => {
        const loadCountries = async () => {
            const countries = await fetchTrademarkTransferCountries();
            setCountryList(countries);
        };
        loadCountries();
    }, []);

    // Fetch selected country's data
    useEffect(() => {
        if (!selectedCountryName) return;

        const fetchCountryData = async () => {
            try {
                const countryData = await fetchTrademarkTransferCountryDetails(selectedCountryName);
                setSelectedCountryData(countryData);
            } catch (err) {
                console.error("Failed to fetch country data", err);
            }
        };

        fetchCountryData();
    }, [selectedCountryName]);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Trademark Transfer Editor</h1>
            <CountrySelector countries={countryList} selectedCountry={selectedCountryName} onSelect={setSelectedCountryName} />
            {selectedCountryData && <TransferEditor countryData={selectedCountryData} />}
        </div>
    );
};

export default TrademarkTransferEditor;