// import React, { useState, useEffect } from 'react'
// import { fetchTrademarkModificationCountries, fetchTrademarkModificationCountryDetails } from '../../helper/Helper'

// // Imports
// import CountrySelector from "../../components/CountrySelector"
// import ModificationEditor from '../../components/editors/ModificationEditor'

// const TrademarkModificationEditor = () => {
//     const [countryList, setCountryList] = useState([]);
//     const [selectedCountryName, setSelectedCountryName] = useState("");
//     const [selectedCountryData, setSelectedCountryData] = useState(null);
//     // const [loading, setLoading] = useState(false);

//     // Fetch all the countries
//     useEffect(() => {
//         const loadCountries = async () => {
//             const countries = await fetchTrademarkModificationCountries();
//             setCountryList(countries);
//         };

//         loadCountries();
//     }, []);

//     // Fetch full data for selected country 
//     useEffect(() => {
//         if (!selectedCountryName) return;

//         const fetchCountryData = async () => {
//             // setLoading(true);
//             try {
//                 const countryData = await fetchTrademarkModificationCountryDetails(selectedCountryName);
//                 console.log("Fetched countryData:", countryData); // ✅ Log here
//                 setSelectedCountryData(countryData);
//             } catch (err) {
//                 console.error("Failed to fetch country data", err);
//             } 
//         };

//         fetchCountryData();
//     }, [selectedCountryName])

//     // const renderEditor = () => {
//     //     if (loading) return <div>Loading country data...</div>;
//     //     if (!selectedCountryData) return null;

//     //     const type = selectedCountryData.structureType;

//     //     switch (type) {
//     //         case "uae":
//     //             return <UAEEditor countryData={selectedCountryData} />;
//     //         case "ksa":
//     //             return <KSAEditor countryData={selectedCountryData} />;
//     //         case "gcc_grouped":
//     //             return <GCCEditor countryData={selectedCountryData} />; 
//     //         case "usa":
//     //             return <USAEditor countryData={selectedCountryData} />;
//     //         case "gcc_flat":
//     //             return <GCCOtherEditor countryData={selectedCountryData} />; 
//     //         case "simple":
//     //             return <OtherEditor countryData={selectedCountryData} />;                 
//     //         default:
//     //             return <div className="text-red-600">Editor not implemented for: {type}</div>;
//     //     }
//     // };

//     return (
//         <div className="p-6">
//             <h1 className="text-2xl font-bold mb-6">Trademark Modification Editor</h1>
//             <CountrySelector countries={countryList} onSelect={setSelectedCountryName} />
//             {/* {renderEditor()} */}
//             <ModificationEditor countryData={selectedCountryData} />
//         </div>
//     )
// }

// export default TrademarkModificationEditor


import React, { useState, useEffect } from 'react';
import { fetchTrademarkModificationCountries, fetchTrademarkModificationCountryDetails } from '../../helper/Helper';

// Components
import CountrySelector from "../../components/CountrySelector";
import ModificationEditor from '../../components/editors/ModificationEditor';

const TrademarkModificationEditor = () => {
    const [countryList, setCountryList] = useState([]);
    const [selectedCountryName, setSelectedCountryName] = useState("");
    const [selectedCountryData, setSelectedCountryData] = useState(null);

    // Fetch country list on mount
    useEffect(() => {
        const loadCountries = async () => {
            const countries = await fetchTrademarkModificationCountries();
            setCountryList(countries);
        };
        loadCountries();
    }, []);

    // Fetch selected country's data
    useEffect(() => {
        if (!selectedCountryName) return;

        const fetchCountryData = async () => {
            try {
                const countryData = await fetchTrademarkModificationCountryDetails(selectedCountryName);
                setSelectedCountryData(countryData);
            } catch (err) {
                console.error("Failed to fetch country data", err);
            }
        };

        fetchCountryData();
    }, [selectedCountryName]);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Trademark Modification Editor</h1>
            <CountrySelector countries={countryList} selectedCountry={selectedCountryName} onSelect={setSelectedCountryName} />
            {selectedCountryData && <ModificationEditor countryData={selectedCountryData} />}
        </div>
    );
};

export default TrademarkModificationEditor;
