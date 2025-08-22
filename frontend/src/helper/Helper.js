// src/helper/Helper.js
import axios from "axios";

// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
const API_BASE_URL = "http://localhost:5000/api";

// Helper to get auth header
const getAuthHeader = () => {
    const token = localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
};

// GET Routes

// Api to get all the countries in the trademarkRegistration collection    - GET
export const fetchTrademarkCountries = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/quotation/trademarkregistration-countries`, { headers: getAuthHeader() });
        return response.data.countries; // Assumes backend returns: { countries: ["UAE", "USA", ...] }
        // return response.data || [];
    } catch (error) {
        console.error("Error fetching countries:", error);
        return [];
    }
};

// Api to get all the countries with structureType === "simple" in the trademarkRegistration collection    - GET
export const fetchTrademarkCountriesSimple = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/quotation/trademarkregistration-countries-simple`, { headers: getAuthHeader() });
        // return response.data.countries;

        // Optional sanity check
        if (Array.isArray(response.data.countries)) {
            return response.data.countries;
        } else {
            console.warn("Unexpected response format:", response.data);
            return [];
        }
    } catch (error) {
        console.error("Error fetching countries:", error);
        return [];
    }
};

// Api to get all the countries in the trademarkModification collection    - GET
export const fetchTrademarkModificationCountries = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/quotation/trademarkmodification-countries`, { headers: getAuthHeader() });
        return response.data.countries; // Assumes backend returns: { countries: ["UAE", "USA", ...] }
    } catch (error) {
        console.error("Error fetching countries:", error);
        return [];
    }
};

// Api to get all the countries in the trademarkTransfer collection    - GET
export const fetchTrademarkTransferCountries = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/quotation/trademarktransfer-countries`, { headers: getAuthHeader() });
        return response.data.countries; // Assumes backend returns: { countries: ["UAE", "USA", ...] }
    } catch (error) {
        console.error("Error fetching countries:", error);
        return [];
    }
};

// Api to get all the countries in the trademarkRenewal collection    - GET
export const fetchTrademarkRenewalCountries = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/quotation/trademarkrenewal-countries`, { headers: getAuthHeader() });
        return response.data.countries; // Assumes backend returns: { countries: ["UAE", "USA", ...] }
    } catch (error) {
        console.error("Error fetching countries:", error);
        return [];
    }
};

// Api to get all the classes in the trademarkClass collection         - GET
export const fetchTrademarkClasses = async () => {
    try {
        const response = await axios.get(`${API_BASE_URL}/trademark-classes`, { headers: getAuthHeader() });
        return response.data.classes;
    } catch (error) {
        console.error("Error fetching classes:", error);
        return [];
    }
};

// Api to get all the details related to that country based on countryName from the trademarkRegistration collection     - GET
export const fetchCountryDetails = async (countryName) => {
    try {
        const encodedName = encodeURIComponent(countryName);
        const response = await axios.get(`${API_BASE_URL}/trademark-registration/${encodedName}`, { headers: getAuthHeader() });
        return response.data;
    } catch (error) {
        console.error("Error fetching country details:", error);
        throw error;
    }
};

// Api to get all the details related to that country based on countryName from the trademarkModification collection     - GET
export const fetchTrademarkModificationCountryDetails = async (countryName) => {
    try {
        const encodedName = encodeURIComponent(countryName);
        const response = await axios.get(`${API_BASE_URL}/trademark-modification/${encodedName}`, { headers: getAuthHeader() });
        return response.data;
    } catch (error) {
        console.error("Error fetching country details:", error);
        throw error;
    }
};

// Api to get all the details related to that country based on countryName from the trademarkTransfer collection     - GET
export const fetchTrademarkTransferCountryDetails = async (countryName) => {
    try {
        const encodedName = encodeURIComponent(countryName);
        const response = await axios.get(`${API_BASE_URL}/trademark-transfer/${encodedName}`, { headers: getAuthHeader() });
        return response.data;
    } catch (error) {
        console.error("Error fetching country details:", error);
        throw error;
    }
};

// Api to get all the details related to that country based on countryName from the trademarkRenewal collection     - GET
export const fetchTrademarkRenewalCountryDetails = async (countryName) => {
    try {
        const encodedName = encodeURIComponent(countryName);
        const response = await axios.get(`${API_BASE_URL}/trademark-renewal/${encodedName}`, { headers: getAuthHeader() });
        return response.data;
    } catch (error) {
        console.error("Error fetching country details:", error);
        throw error;
    }
};












// POST Routes

// Api for register user   -  POST 
export const registerUser = async (registerData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/auth/register`, registerData);
        return response.data;
    } catch (error) {
        console.error("Register error:", error.response?.data || error.message);
        throw error;
    }
};

// Api for login users     -  POST 
export const loginUser = async (loginData) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/auth/login`, loginData);
        return response.data; // Usually returns token and user info
    } catch (error) {
        console.error("Login error:", error.response?.data || error.message);
        throw error;
    }
};

// Api to post the trademarkForm data to the quotationTrademarkRegistration collection and generate the pdf  - POST 
export const postTrademarkRegistration = async (formData) => {
    try {
        const response = await axios.post(
            `${API_BASE_URL}/quotation/trademarkregistration`,
            formData,
            {
                responseType: "blob",
                headers: getAuthHeader(),
            }
        );
        return response;
    } catch (error) {
        console.error("Backend error message:", error.response?.data || error.message);
        throw error;
    }
};

// Api to post the multiple countries trademarkForm data to the quotationMultipleCountriesTrademarkRegistration collection and generate the pdf  - POST 
export const postMultipleCountriesTrademarkRegistration = async (formData) => {
    try {
        const response = await axios.post(
            `${API_BASE_URL}/quotation/trademarkregistration-multiple-countries`,
            formData,
            {
                responseType: "blob",
                headers: getAuthHeader(),
            }
        );
        return response;
    } catch (error) {
        console.error("Backend error message:", error.response?.data || error.message);
        throw error;
    }
};

// Api to post the international countries trademarkForm data to the quotationInternationalCart collection and generate the pdf   - POST
export const postTrademarkRegistrationInternationalCart = async (formData) => {
    try {
        const response = await axios.post(
            `${API_BASE_URL}/quotation/trademarkregistration-internationalcart`,
            formData,
            {
                responseType: "blob",
                headers: getAuthHeader(),
            }
        );
        return response;
    } catch (error) {
        console.error("Backend error message:", error.response?.data || error.message);
        throw error;
    }
};

// Api to post the trademarkForm data to the quotationTrademarkModification collection and generate the pdf  - POST 
export const postTrademarkModification = async (formData) => {
    try {
        const response = await axios.post(
            `${API_BASE_URL}/quotation/trademarkmodification`,
            formData,
            {
                responseType: "blob",
                headers: getAuthHeader(),
            }
        );
        return response;
    } catch (error) {
        console.error("Backend error message:", error.response?.data || error.message);
        throw error;
    }
};

// Api to post the trademarkForm data to the quotationTrademarkTransfer collection and generate the pdf  - POST 
export const postTrademarkTransfer = async (formData) => {
    try {
        const response = await axios.post(
            `${API_BASE_URL}/quotation/trademarktransfer`,
            formData,
            {
                responseType: "blob",
                headers: getAuthHeader(),
            }
        );
        return response;
    } catch (error) {
        console.error("Backend error message:", error.response?.data || error.message);
        throw error;
    }
};

// Api to post the trademarkForm data to the quotationTrademarkRenewal collection and generate the pdf  - POST 
export const postTrademarkRenewal = async (formData) => {
    try {
        const response = await axios.post(
            `${API_BASE_URL}/quotation/trademarkrenewal`,
            formData,
            {
                responseType: "blob",
                headers: getAuthHeader(),
            }
        );
        return response;
    } catch (error) {
        console.error("Backend error message:", error.response?.data || error.message);
        throw error;
    }
};

// Api to post the searchProposalForm data to the searchProposal collection and generate the pdf         - POST
export const postSearchProposal = async (submissionData) => {
    try {
        const response = await axios.post(
            `${API_BASE_URL}/search-proposal`,
            submissionData,
            {
                responseType: "blob",
                headers: {
                    ...getAuthHeader(),
                    "Content-Type": "multipart/form-data",
                },
            }
        );
        return response;
    } catch (error) {
        console.error("Backend error message:", error.response?.data || error.message);
        throw error;
    }
};

// Api to add new country and the country details in the trademarkRegistration collection        - POST
export const addTrademarkRegistrationCountry = async (payload) => {
    try {
        const response = await axios.post(
            `${API_BASE_URL}/trademark-registration/add-country`,
            payload,
            {
                headers: {
                    ...getAuthHeader(),
                    "Content-Type": "application/json",
                },
            }
        );
        return response.data;
    } catch (error) {
        console.error("Backend error message:", error.response?.data || error.message);
        throw error;
    }
};









// PUT Routes

// Api to update the specific country's data in the trademarkRegistration collection       - PUT
export const updateCountryDetails = async (countryName, updatedData) => {
    try {
        const encoded = encodeURIComponent(countryName);
        const response = await axios.put(`${API_BASE_URL}/trademark-registration/${encoded}`, updatedData, {
            headers: getAuthHeader(),
        });
        return response.data;
    } catch (error) {
        console.error("Error updating country data:", error);
        throw error;
    }
};

// Api to update the specific country's data in the trademarkModification collection       - PUT
export const updateModificationCountryDetails = async (countryName, updatedData) => {
    try {
        const encoded = encodeURIComponent(countryName);
        const response = await axios.put(`${API_BASE_URL}/trademark-modification/${encoded}`, updatedData, {
            headers: getAuthHeader(),
        });
        return response.data;
    } catch (error) {
        console.error("Error updating country data:", error);
        throw error;
    }
};

// Api to update the specific country's data in the trademarkTransfer collection       - PUT
export const updateTransferCountryDetails = async (countryName, updatedData) => {
    try {
        const encoded = encodeURIComponent(countryName);
        const response = await axios.put(`${API_BASE_URL}/trademark-transfer/${encoded}`, updatedData, {
            headers: getAuthHeader(),
        });
        return response.data;
    } catch (error) {
        console.error("Error updating country data:", error);
        throw error;
    }
};

// Api to update the specific country's data in the trademarkRenewal collection       - PUT
export const updateRenewalCountryDetails = async (countryName, updatedData) => {
    try {
        const encoded = encodeURIComponent(countryName);
        const response = await axios.put(`${API_BASE_URL}/trademark-renewal/${encoded}`, updatedData, {
            headers: getAuthHeader(),
        });
        return response.data;
    } catch (error) {
        console.error("Error updating country data:", error);
        throw error;
    }
};







/* DELETE Routes */

// Api to delete the countries in the trademarkRegistration collection                    - DELETE
export const deleteTrademarkCountry = async (countryName) => {
    try {
        const response = await axios.delete(
            `${API_BASE_URL}/trademark-registration-countries/${encodeURIComponent(countryName)}`,
            {
                headers: getAuthHeader(),
            }
        );
        return response.data;
    } catch (error) {
        console.error("Error deleting country:", error);
        throw error;
    }
};