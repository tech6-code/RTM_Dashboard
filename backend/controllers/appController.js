import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// Import Models
import User from "../models/User.model.js";
import TrademarkRegistration from "../models/TrademarkRegistration.model.js";
import TrademarkModification from "../models/TrademarkModification.model.js";
import TrademarkTransfer from "../models/TrademarkTransfer.model.js";
import TrademarkRenewal from "../models/TrademarkRenewal.model.js";
import TrademarkClass from "../models/TrademarkClasses.model.js";
import QuotationTrademarkRegistration from "../models/QuotationTrademarkRegistration.model.js";
import QuotationMultipleCountriesTrademarkRegistration from "../models/QuotationMultipleCountriesTrademarkRegistration.js";
import QuotationInternationalCart from "../models/QuotationInternationalCart.js"
import QuotationTrademarkModification from "../models/QuotationTrademarkModification.model.js";
import QuotationTrademarkTransfer from "../models/QuotationTrademarkTransfer.model.js";
import QuotationTrademarkRenewal from "../models/QuotationTrademarkRenewal.model.js";
import SearchProposal from "../models/SearchProposal.model.js";

// Helper to generate JWT
const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "1d" });
};

/* GET Route Controllers */

// Controller to get all the countries from the trademarkRegistration collection
export const trademarkRegistrationCountries = async (req, res) => {
    try {
        const countries = await TrademarkRegistration.find(
            { countryName: { $exists: true } }, // only documents with countryName
            { countryName: 1, _id: 0 } // include only countryName, exclude _id
        );

        // Extract country names into an array
        const countryList = countries.map(c => c.countryName).filter(Boolean); // remove null/undefined

        res.json({ countries: countryList });
    } catch (err) {
        console.error("Error fetching country names:", err);
        res.status(500).json({ error: "Internal server error" });
    }
}

// Controller to get all the countries with structureType === "simple" in the trademarkRegistration collection
export const trademarkRegistrationCountriesSimple = async (req, res) => {
    try {
        // Get distinct country names where structureType is 'simple'
        const countryList = await TrademarkRegistration.find({ structureType: 'simple' }).distinct('countryName');

        // Optional: remove falsy values (just in case)
        const filteredCountries = countryList.filter(Boolean);

        res.json({ countries: filteredCountries });
    } catch (err) {
        console.error("Error fetching country names:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};


// Controller to get all the countries from the trademarkModification collection
export const trademarkModificationCountries = async (req, res) => {
    try {
        const countries = await TrademarkModification.find(
            { countryName: { $exists: true } }, // only documents with countryName
            { countryName: 1, _id: 0 } // include only countryName, exclude _id
        );

        // Extract country names into an array
        const countryList = countries.map(c => c.countryName).filter(Boolean); // remove null/undefined

        res.json({ countries: countryList });
    } catch (err) {
        console.error("Error fetching country names:", err);
        res.status(500).json({ error: "Internal server error" });
    }
}

// Controller to get all the countries from the trademarkTransfer collection
export const trademarkTransferCountries = async (req, res) => {
    try {
        const countries = await TrademarkTransfer.find(
            { countryName: { $exists: true } }, // only documents with countryName
            { countryName: 1, _id: 0 } // include only countryName, exclude _id
        );

        // Extract country names into an array
        const countryList = countries.map(c => c.countryName).filter(Boolean); // remove null/undefined

        res.json({ countries: countryList });
    } catch (err) {
        console.error("Error fetching country names:", err);
        res.status(500).json({ error: "Internal server error" });
    }
}

// Controller to get all the countries from the trademarkRenewal collection
export const trademarkRenewalCountries = async (req, res) => {
    try {
        const countries = await TrademarkRenewal.find(
            { countryName: { $exists: true } }, // only documents with countryName
            { countryName: 1, _id: 0 } // include only countryName, exclude _id
        );

        // Extract country names into an array
        const countryList = countries.map(c => c.countryName).filter(Boolean); // remove null/undefined

        res.json({ countries: countryList });
    } catch (err) {
        console.error("Error fetching country names:", err);
        res.status(500).json({ error: "Internal server error" });
    }
}

// Controller to get all the trademarkClasses from the trademarkClasses collection
export const trademarkClasses = async (req, res) => {
    try {
        const classes = await TrademarkClass.find({}, { _id: 0 });
        res.json({ classes });
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch trademark classes" });
    }
}

// Controller to get all the details related to that country using the countryName from the trademarkRegistration collection
export const getCountryDetailsByTrademarkRegistrationCountryName = async (req, res) => {
    try {
        const countryName = decodeURIComponent(req.params.name);

        const countryDetails = await TrademarkRegistration.findOne({ countryName });

        if (!countryDetails) {
            return res.status(404).json({ message: "Country not found" });
        }

        res.status(200).json(countryDetails);
    } catch (error) {
        console.error("Error fetching country details:", error);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
}

// Controller to get all the details related to that country using the countryName from the trademarkModification collection
export const getCountryDetailsByTrademarkModificationCountryName = async (req, res) => {
    try {
        const countryName = decodeURIComponent(req.params.name);

        const countryDetails = await TrademarkModification.findOne({ countryName });

        if (!countryDetails) {
            return res.status(404).json({ message: "Country not found" });
        }

        res.status(200).json(countryDetails);
    } catch (error) {
        console.error("Error fetching country details:", error);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
}

// Controller to get all the details related to that country using the countryName from the trademarkTransfer collection
export const getCountryDetailsByTrademarkTransferCountryName = async (req, res) => {
    try {
        const countryName = decodeURIComponent(req.params.name);

        const countryDetails = await TrademarkTransfer.findOne({ countryName });

        if (!countryDetails) {
            return res.status(404).json({ message: "Country not found" });
        }

        res.status(200).json(countryDetails);
    } catch (error) {
        console.error("Error fetching country details:", error);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
}

// Controller to get all the details related to that country using the countryName from the trademarkRenewal collection
export const getCountryDetailsByTrademarkRenewalCountryName = async (req, res) => {
    try {
        const countryName = decodeURIComponent(req.params.name);

        const countryDetails = await TrademarkRenewal.findOne({ countryName });

        if (!countryDetails) {
            return res.status(404).json({ message: "Country not found" });
        }

        res.status(200).json(countryDetails);
    } catch (error) {
        console.error("Error fetching country details:", error);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
}















/* POST Route Controllers */

// Controller for registered users
export const registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    try {
        const existing = await User.findOne({ $or: [{ email }, { username }] });
        if (existing) return res.status(400).json({ message: "User already exists" });

        const newUser = await User.create({ username, email, password });
        const token = generateToken(newUser._id);

        res.status(201).json({
            message: "Registration successful",
            token,
            user: { id: newUser._id, username: newUser.username, email: newUser.email },
        });
    } catch (err) {
        res.status(500).json({ message: "Registration failed", error: err.message });
    }
};

// Controller for login users
export const loginUser = async (req, res) => {
    const { username, password } = req.body;

    try {
        const user = await User.findOne({ username });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        const token = generateToken(user._id);

        res.status(200).json({
            message: "Login successful",
            token,
            user: { id: user._id, username: user.username, email: user.email },
        });
    } catch (err) {
        res.status(500).json({ message: "Login failed", error: err.message });
    }
};

// Controller to store all the trademarkRegistration quotation in the quotationTrademarkRegistration collection
export const quotationTrademarkRegistration = async (req, res, next) => {
    try {
        const { companyName, date, trademarkType, trademarkNumber, classNumber, country } = req.body;

        // Save to DB
        const quotation = await QuotationTrademarkRegistration.create({ companyName, date, trademarkType, trademarkNumber, classNumber, country });

        // Attach saved record to req so pdfGenerator can use it
        req.quotation = quotation;

        next();
    } catch (error) {
        console.log("Error generating quotation:", error);
        res.status(500).json({ message: "Failed to generate quotation" });
    }
}

// Controller to store all multiple countries trademarkRegistration quotation in the quotationTrademarkRegistration collection
export const quotationMultipleCountriesTrademarkRegistration = async (req, res, next) => {
    try {
        const { companyName, date, trademarkType, trademarkNumber, classNumber, countries } = req.body;

        // Save to DB
        const quotation = await QuotationMultipleCountriesTrademarkRegistration.create({ companyName, date, trademarkType, trademarkNumber, classNumber, countries });

        // Attach saved record to req so pdfGenerator can use it
        req.quotation = quotation;

        next();
    } catch (error) {
        console.log("Error generating quotation:", error);
        res.status(500).json({ message: "Failed to generate quotation" });
    }
}

// Controller to store the internation countries data in the quotationInternationalCart collection
export const quotationTrademarkRegistrationInternationalCart = async (req, res, next) => {
    try {
        const { companyName, date, trademarkType, trademarkNumber, classNumber, country } = req.body;

        // Save to DB
        const quotation = await QuotationInternationalCart.create({ companyName, date, trademarkType, trademarkNumber, classNumber, country });

        // Attach saved record to req so pdfGenerator can use it
        req.quotation = quotation;

        next();
    } catch (error) {
        console.log("Error generating quotation:", error);
        res.status(500).json({ message: "Failed to generate quotation" });
    }
}

// Controller to store all the trademarkModification quotation in the quotationTrademarkModification collection
export const quotationTrademarkModification = async (req, res, next) => {
    try {
        const { companyName, date, trademarkType, trademarkNumber, classNumber, country } = req.body;

        // Save to DB
        const quotation = await QuotationTrademarkModification.create({ companyName, date, trademarkType, trademarkNumber, classNumber, country });

        // Attach saved record to req so pdfGenerator can use it
        req.quotation = quotation;

        next();
    } catch (error) {
        console.log("Error generating quotation:", error);
        res.status(500).json({ message: "Failed to generate quotation" });
    }
}

// Controller to store all the trademarkTransfer quotation in the quotationTrademarkTransfer collection
export const quotationTrademarkTransfer = async (req, res, next) => {
    try {
        const { companyName, date, trademarkType, trademarkNumber, classNumber, country } = req.body;

        // Save to DB
        const quotation = await QuotationTrademarkTransfer.create({ companyName, date, trademarkType, trademarkNumber, classNumber, country });

        // Attach saved record to req so pdfGenerator can use it
        req.quotation = quotation;

        next();
    } catch (error) {
        console.log("Error generating quotation:", error);
        res.status(500).json({ message: "Failed to generate quotation" });
    }
}

// Controller to store all the trademarkRenewal quotation in the quotationTrademarkRenewal collection
export const quotationTrademarkRenewal = async (req, res, next) => {
    try {
        const { companyName, date, trademarkType, trademarkNumber, classNumber, country } = req.body;

        // Save to DB
        const quotation = await QuotationTrademarkRenewal.create({ companyName, date, trademarkType, trademarkNumber, classNumber, country });

        // Attach saved record to req so pdfGenerator can use it
        req.quotation = quotation;

        next();
    } catch (error) {
        console.log("Error generating quotation:", error);
        res.status(500).json({ message: "Failed to generate quotation" });
    }
}

// Controller to store all the searchProposal in the searchProposal collection
export const searchProposal = async (req, res, next) => {
    try {
        const {
            companyName,
            applicantName,
            brandName,
            date,
            trademarkClasses,
            country,
            businessActivities,
            address
        } = req.body;

        const brandLogoPath = req.file?.path || null;

        const newProposal = new SearchProposal({
            companyName,
            applicantName,
            brandName,
            brandLogoPath,
            date,
            trademarkClasses,
            country,
            businessActivities,
            address,
        });

        const saved = await newProposal.save();

        // Attach data to req for PDF generation
        req.proposalData = saved;

        next(); // go to PDF generator
    } catch (err) {
        console.error("Error saving proposal:", err);
        res.status(500).json({ error: "Failed to save proposal data" });
    }
}

// Controller to add new country and that country details in the trademarkRegistration collection
export const addCountryInTrademarkRegistration = async (req, res) => {
    try {
        const data = req.body;

        // You can add extra validation here if needed
        if (!data.countryName || !data.structureType) {
            return res.status(400).json({ error: "countryName and structureType are required" });
        }

        // Create & save the new country document
        const newCountry = new TrademarkRegistration(data);
        await newCountry.save();

        res.status(201).json({ message: "Country added successfully", country: newCountry });
    } catch (err) {
        console.error("[AddCountry] Error adding country to TrademarkRegistration:", err.message);
        res.status(500).json({ error: "Internal server error" });
    }
}













/* PUT Routes Controllers */

// Controller to update a specific country's data based on countryName in the trademarkRegistration collection
export const updateTrademarkRegistrationByCountryName = async (req, res) => {
    try {
        const countryName = decodeURIComponent(req.params.countryName);
        const updatedData = req.body;

        const result = await TrademarkRegistration.updateOne(
            { countryName },
            { $set: updatedData }
        );

        if (result.modifiedCount === 0) {
            return res.status(404).json({ message: "No matching country found or data unchanged." });
        }

        res.json({ message: "Trademark registration updated successfully." });
    } catch (error) {
        console.error("Update error:", error);
        res.status(500).json({ message: "Failed to update country data." });
    }
}

// Controller to update a specific country's data based on countryName in the trademarkRegistration collection
export const updateTrademarkModificationByCountryName = async (req, res) => {
    try {
        const countryName = decodeURIComponent(req.params.countryName);
        const updatedData = req.body;

        const result = await TrademarkModification.updateOne(
            { countryName },
            { $set: updatedData }
        );

        if (result.modifiedCount === 0) {
            return res.status(404).json({ message: "No matching country found or data unchanged." });
        }

        res.json({ message: "Trademark modification updated successfully." });
    } catch (error) {
        console.error("Update error:", error);
        res.status(500).json({ message: "Failed to update country data." });
    }
}

// Controller to update a specific country's data based on countryName in the trademarkTransfer collection
export const updateTrademarkTransferByCountryName = async (req, res) => {
    try {
        const countryName = decodeURIComponent(req.params.countryName);
        const updatedData = req.body;

        const result = await TrademarkTransfer.updateOne(
            { countryName },
            { $set: updatedData }
        );

        if (result.modifiedCount === 0) {
            return res.status(404).json({ message: "No matching country found or data unchanged." });
        }

        res.json({ message: "Trademark transfer updated successfully." });
    } catch (error) {
        console.error("Update error:", error);
        res.status(500).json({ message: "Failed to update country data." });
    }
}

// Controller to update a specific country's data based on countryName in the trademarkRenewal collection
export const updateTrademarkRenewalByCountryName = async (req, res) => {
    try {
        const countryName = decodeURIComponent(req.params.countryName);
        const updatedData = req.body;

        const result = await TrademarkRenewal.updateOne(
            { countryName },
            { $set: updatedData }
        );

        if (result.modifiedCount === 0) {
            return res.status(404).json({ message: "No matching country found or data unchanged." });
        }

        res.json({ message: "Trademark renewal updated successfully." });
    } catch (error) {
        console.error("Update error:", error);
        res.status(500).json({ message: "Failed to update country data." });
    }
}






/* DELETE Routes Controllers */

// Controller to delete the countries in the trademarkRegistration collection
export const deleteTrademarkCountry = async (req, res) => {
    const { country } = req.params;

    try {
        const result = await TrademarkRegistration.deleteMany({ countryName: country });

        if (result.deletedCount === 0) {
            return res.status(404).json({ error: "Country not found" });
        }

        res.json({ message: `${country} deleted successfully` });
    } catch (err) {
        console.error("Error deleting country:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};