import express from "express";

// Import Controller Route
import * as controller from "../controllers/appController.js"

// Import Middleware Route
import { pdfGenerator } from "../middleware/pdfGenerator.js";
import { searchProposalPdfGenerator } from "../middleware/searchProposalPdfGenerator.js";
import { multipleCountriesPdfGenerator } from "../middleware/multipleCountriesPdfGenerator.js";
import { internationalCartPdfGenerator } from "../middleware/internationalCartPdfGenerator.js";
import authMiddleware from "../middleware/authMiddleware.js";

// Import upload function multer
import upload from "../config/multer.js";

const router = express.Router();


/* GET Routes */

// Route to get all the countries from the trademarkRegistration collection - /api/quotation/trademarkregistration-countries
router.route("/quotation/trademarkregistration-countries").get(authMiddleware, controller.trademarkRegistrationCountries);

// Route to get all the countries with structureType === "simple" in the trademarkRegistration collection - /api/quotation/trademarkregistration-countries-simple
router.route("/quotation/trademarkregistration-countries-simple").get(authMiddleware, controller.trademarkRegistrationCountriesSimple);

// Route to get all the countries from the trademarkModification collection - /api/quotation/trademarkmodification-countries
router.route("/quotation/trademarkmodification-countries").get(authMiddleware, controller.trademarkModificationCountries);

// Route to get all the countries from the trademarkTransfer collection - /api/quotation/trademarktransfer-countries
router.route("/quotation/trademarktransfer-countries").get(authMiddleware, controller.trademarkTransferCountries);

// Route to get all the countries from the trademarkRenewal collection - /api/quotation/trademarkrenewal-countries
router.route("/quotation/trademarkrenewal-countries").get(authMiddleware, controller.trademarkRenewalCountries);

// Route to get all the trademarkClasses from the trademarkClass collection - /api/trademark-classes
router.route("/trademark-classes").get(authMiddleware, controller.trademarkClasses);

// Route to get all the details related to the country using the countryName from the trademarkRegistration collection - /api/tradermark-registration/:name
router.route("/trademark-registration/:name").get(authMiddleware, controller.getCountryDetailsByTrademarkRegistrationCountryName);

// Route to get all the details related to the country using the countryName from the trademarkModification collection - /api/tradermark-modification/:name
router.route("/trademark-modification/:name").get(authMiddleware, controller.getCountryDetailsByTrademarkModificationCountryName);

// Route to get all the details related to the country using the countryName from the trademarkTransfer collection - /api/tradermark-transfer/:name
router.route("/trademark-transfer/:name").get(authMiddleware, controller.getCountryDetailsByTrademarkTransferCountryName);

// Route to get all the details related to the country using the countryName from the trademarkRenewal collection - /api/tradermark-renewal/:name
router.route("/trademark-renewal/:name").get(authMiddleware, controller.getCountryDetailsByTrademarkRenewalCountryName);













/* POST Routes */

// Route for register users
router.route("/auth/register").post(controller.registerUser);

// Route for login users
router.route("/auth/login").post(controller.loginUser);

// Route to store all the trademarkRegistration quotation in the quotationTrademarkRegistration colection - /api/quotation/trademarkregistration
router.route("/quotation/trademarkregistration").post(authMiddleware, controller.quotationTrademarkRegistration, pdfGenerator);

// Route to store all the multiple countries trademarkRegistration quotation in the quotationMultipleCountriesTrademarkRegistration colection - /api/quotation/trademarkregistration
router.route("/quotation/trademarkregistration-multiple-countries").post(authMiddleware, controller.quotationMultipleCountriesTrademarkRegistration, multipleCountriesPdfGenerator);

// Route to store all the international countries quotation data in the quotationInternationalCart collection - /api/quotation/trademarkregistration-internationalcart
router.route("/quotation/trademarkregistration-internationalcart").post(authMiddleware, controller.quotationTrademarkRegistrationInternationalCart, internationalCartPdfGenerator); 

// Route to store all the trademarkModification quotation in the quotationTrademarkModification colection - /api/quotation/trademarkmodification
router.route("/quotation/trademarkmodification").post(authMiddleware, controller.quotationTrademarkModification, pdfGenerator);

// Route to store all the trademarkTransfer quotation in the quotationTrademarkTransfer colection - /api/quotation/trademarktransfer
router.route("/quotation/trademarktransfer").post(authMiddleware, controller.quotationTrademarkTransfer, pdfGenerator);

// Route to store all the trademarkRenewal quotation in the quotationTrademarkRenewal colection - /api/quotation/trademarkrenewal
router.route("/quotation/trademarkrenewal").post(authMiddleware, controller.quotationTrademarkRenewal, pdfGenerator);

// Route to store all the searchProposal in the searchProposal collection - /api/search-proposal
router.route("/search-proposal").post(authMiddleware, upload.single("brandLogo"), controller.searchProposal, searchProposalPdfGenerator);

// Route to add new country and that counrty details to the trademarkRegistration collection - /api/trademark-registration/add-country
router.route("/trademark-registration/add-country").post(authMiddleware, controller.addCountryInTrademarkRegistration);













/* PUT Routes */

// Route to update a specific country's data based on countryName in the trademarkRegistration collection    - /api/trademark-registration/:countryName 
router.route("/trademark-registration/:countryName").put(authMiddleware, controller.updateTrademarkRegistrationByCountryName);

// Route to update a specific country's data based on countryName in the trademarkModification collection    - /api/trademark-modification/:countryName 
router.route("/trademark-modification/:countryName").put(authMiddleware, controller.updateTrademarkModificationByCountryName);

// Route to update a specific country's data based on countryName in the trademarkTransfer collection    - /api/trademark-transfer/:countryName 
router.route("/trademark-transfer/:countryName").put(authMiddleware, controller.updateTrademarkTransferByCountryName);

// Route to update a specific country's data based on countryName in the trademarkRenewal collection    - /api/trademark-renewal/:countryName 
router.route("/trademark-renewal/:countryName").put(authMiddleware, controller.updateTrademarkRenewalByCountryName);







/* DELETE Routes */

// Route to delete the countries in the trademarkRegistration collection     - /api/trademark-registration/:country
router.route("/trademark-registration-countries/:country").delete(authMiddleware, controller.deleteTrademarkCountry);

export default router;  