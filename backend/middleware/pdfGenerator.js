import puppeteer from "puppeteer";
import ejs from "ejs";
import path from "path";
import fs from "fs";
import { dirname } from 'path';
import { fileURLToPath } from 'url';

// Models
import TrademarkRegistration from "../models/TrademarkRegistration.model.js";
import TrademarkModification from "../models/TrademarkModification.model.js";
import TrademarkTransfer from "../models/TrademarkTransfer.model.js";
import TrademarkRenewal from "../models/TrademarkRenewal.model.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

const templateMap = {
    // "registration": {
    //     "UAE-Normal": "uae_normal_registration",
    //     "UAE-VIP": "uae_vip_registration",
    //     "KSA": "ksa_registration",
    //     "GCC": "gcc_registration",
    //     "Qatar": "gccother_registration",
    //     "Oman": "gccother_registration",
    //     "Bahrain": "gccother_registration",
    //     "Kuwait": "gccother_registration",
    //     "USA": "usa_registration",
    //     "Other-Countries": "othercountries_registration"
    // },
    "registration": {
        "uae": "uae_normal_registration",
        "ksa": "ksa_registration",
        "gcc_grouped": "gcc_registration",
        "gcc_flat": "gccother_registration",
        // "oman": "gccother_registration",
        // "bahrain": "gccother_registration",
        // "kuwait": "gccother_registration",
        "usa": "usa_registration",
        "other": "othercountries_registration"
    },
    "transfer": {
        "uae": "uae_trademark_transfer"
    },
    "modification": {
        "uae": "uae_trademark_modification"
    },
    "renewal": {
        "uae": "trademark_renewal"
    }
};

// fetch the exact template based trademarkType and country
// function fetchTemplate(_trademarkType, _country) {
//     console.log(_country);
//     if (templateMap[_trademarkType]) {
//         if (templateMap[_trademarkType][_country]) {
//             return templateMap[_trademarkType][_country];
//         }
//         return templateMap[_trademarkType]["Other-Countries"];
//     }
//     return "default_template";
// }
function fetchTemplate(trademarkType, structureType) {
    const defaultTemplate = "default_template";

    if (!templateMap[trademarkType]) return defaultTemplate;

    const typeMap = templateMap[trademarkType];

    return typeMap[structureType.toLowerCase()] || typeMap["other"] || defaultTemplate;
}



function filterCountryName(_countryName) {
    if (_countryName == 'UAE-Normal' || _countryName == 'UAE-VIP') {
        return 'UAE'
    }
    else {
        return _countryName;
    }
}


export const pdfGenerator = async (req, res) => {
    try {
        const { country, trademarkType, companyName, trademarkNumber, date, classNumber } = req.quotation;
        console.log(req.quotation);

        // fetch the specific country related all the information based on trademark type
        let countryData;
        if (trademarkType === "registration") {
            countryData = await TrademarkRegistration.findOne({ countryName: country });
            console.log("Country Data:", countryData);
        } else if (trademarkType === "modification") {
            countryData = await TrademarkModification.findOne({ countryName: country });
            console.log("Country Data:", countryData);
        } else if (trademarkType === "transfer") {
            countryData = await TrademarkTransfer.findOne({ countryName: country });
            console.log("Country Data:", countryData);
        } else {
            countryData = await TrademarkRenewal.findOne({ countryName: country });
            console.log("Country Data:", countryData);
        }

        if (!countryData) {
            return res.status(404).json({ message: "Country Data Not Found" });
        }

        const structureType = countryData.structureType;

        if (!structureType) {
            return res.status(400).json({ message: "structureType is missing in country data" });
        }

        // dynamically fetch the country related static data and pass it to template to populate the data
        let searchData = [];
        let registrationData = [];
        let totalData = 0;
        let timePeriod = '';
        let priceBreakdown = [];
        let transferFees = [];
        let transferTotal = 0;
        let searchPaymentFee = 0;
        let registerPaymentFee = 0;
        let intentToUseFee = 0;
        let paymentTermsFee = [];

        // if (country === 'UAE-Normal' || country === 'UAE-VIP' || (trademarkType == "modification" && country == "UAE") || (trademarkType == "transfer" && country == "UAE") || (trademarkType == "renewal" && country == "UAE")) {
        //     searchData = countryData.search || [];
        //     registrationData = countryData.registration || [];
        //     totalData = countryData.total || 0;
        //     timePeriod =
        //         countryData.timePeriod ||
        //         (registrationData.find(item => item.timePeriod) || {}).timePeriod ||
        //         '';
        //     priceBreakdown = countryData.priceBreakdown;
        //     transferFees = countryData.fees || [];
        //     transferTotal = countryData.total || 0;
        //     searchPaymentFee = countryData.searchPaymentTerm || 0;
        //     registerPaymentFee = countryData.registerPaymentTerm || 0;
        // } else if (country === 'KSA') {
        //     registrationData = countryData.registration || [];
        //     totalData = countryData.total || 0;
        //     timePeriod = countryData.timePeriod || '';
        //     registerPaymentFee = countryData.registerPaymentTerm || 0;
        // } else if (country === 'GCC') {
        //     registrationData = countryData.values?.data || []; // Will be used in table loop
        //     totalData = countryData.values?.total || {};       // For total row
        //     searchData = [];
        //     timePeriod = '';
        // }
        // else if (['Qatar', 'Oman', 'Bahrain', 'Kuwait'].includes(country)) {
        //     registrationData = [{
        //         country: countryData.countryName,
        //         search: countryData.search || null,
        //         registration: countryData.registration || 0,
        //         total: countryData.total || 0,
        //         timePeriod: countryData.timePeriod || ''
        //     }];

        //     // total row = same as registration row since it’s only 1 country
        //     totalData = {
        //         search: countryData.search || null,
        //         registration: countryData.registration || 0,
        //         total: countryData.total || 0
        //     };

        //     searchData = [];
        //     timePeriod = countryData.timePeriod || '';
        // } else if (country === 'USA') {
        //     registrationData = [
        //         { label: 'Trademark Application', fee: countryData.fee || 0 },
        //         { label: 'Intent to Use', fee: countryData.intentToUse || 0 },

        //     ];

        //     totalData = (countryData.fee || 0) + (countryData.intentToUse || 0);
        //     timePeriod = countryData.timePeriod || '';
        //     intentToUseFee = countryData.intentToUse || 0;
        //     paymentTermsFee = countryData.paymentTerms || [];

        // } else {
        //     // All other countries that follow flat structure
        //     registrationData = [
        //         {
        //             country: countryData.countryName,
        //             fee: countryData.fee || 0,
        //             time: countryData.timePeriod || ''
        //         }
        //     ];

        //     totalData = countryData.fee || 0;
        //     timePeriod = countryData.timePeriod || '';
        // }

        if (structureType === 'uae') {
            searchData = countryData.search || [];
            registrationData = countryData.registration || [];
            totalData = countryData.total || 0;
            timePeriod =
                countryData.timePeriod ||
                (registrationData.find(item => item.timePeriod) || {}).timePeriod ||
                '';
            priceBreakdown = countryData.priceBreakdown;
            transferFees = countryData.fees || [];
            transferTotal = countryData.total || 0;
            searchPaymentFee = countryData.searchPaymentTerm || 0;
            registerPaymentFee = countryData.registerPaymentTerm || 0;

        } else if (structureType === 'ksa') {
            registrationData = countryData.registration || [];
            totalData = countryData.total || 0;
            timePeriod = countryData.timePeriod || '';
            registerPaymentFee = countryData.registerPaymentTerm || 0;

        } else if (structureType === 'gcc_grouped') {
            registrationData = countryData.values?.data || [];
            totalData = countryData.values?.total || {};
            searchData = [];
            timePeriod = '';

        } else if (structureType === "gcc_flat") {
            registrationData = [{
                country: countryData.countryName,
                search: countryData.search || null,
                registration: countryData.registration || 0,
                total: countryData.total || 0,
                timePeriod: countryData.timePeriod || ''
            }];

            totalData = {
                search: countryData.search || null,
                registration: countryData.registration || 0,
                total: countryData.total || 0
            };

            searchData = [];
            timePeriod = countryData.timePeriod || '';

        } else if (structureType === 'usa') {
            registrationData = [
                { label: 'Trademark Application', fee: countryData.fee || 0 },
                { label: 'Intent to Use', fee: countryData.intentToUse || 0 },
            ];

            totalData = (countryData.fee || 0) + (countryData.intentToUse || 0);
            timePeriod = countryData.timePeriod || '';
            intentToUseFee = countryData.intentToUse || 0;
            paymentTermsFee = countryData.paymentTerms || [];

        } else {
            // Default structure
            registrationData = [
                {
                    country: countryData.countryName,
                    fee: countryData.fee || 0,
                    time: countryData.timePeriod || ''
                }
            ];

            totalData = countryData.fee || 0;
            timePeriod = countryData.timePeriod || '';
        }

        // find the exact template for each countries
        // const templateName = fetchTemplate(trademarkType, country);
        const templateName = fetchTemplate(trademarkType, structureType);
        if (!templateName) {
            return res.status(400).json({ message: "Template not found for selection." });
        }

        // change the country name 
        const filteredCountryName = filterCountryName(country);
        const displayCountry = filteredCountryName;

        // choose the template
        const templatePath = path.join(__dirname, '../templates', `${templateName}.ejs`);

        // send to ejs
        const html = await ejs.renderFile(templatePath, {
            companyName,
            date,
            trademarkNumber,
            country: displayCountry,
            classNumber,
            searchData,
            registrationData,
            totalData,
            timePeriod,
            priceBreakdown,
            transferFees,
            transferTotal,
            searchPaymentFee,
            registerPaymentFee,
            intentToUseFee,
            paymentTermsFee
        });

        // puppeteer logic
        const browser = await puppeteer.launch({
            headless: 'new',
            args: ['--no-sandbox', '--disable-setuid-sandbox'],
        });
        const page = await browser.newPage();
        await page.setContent(html, { waitUntil: 'networkidle0' });

        const logoPath = path.join(__dirname, '../public/images/RTM-Logo.webp');
        const logoBase64 = fs.readFileSync(logoPath).toString('base64');
        const logoMimeType = 'image/webp';
        const logoDataUri = `data:${logoMimeType};base64,${logoBase64}`;

        const footerImagePath = path.join(__dirname, '../public/images/footer.jpg');
        const footerImageBase64 = fs.readFileSync(footerImagePath).toString('base64');
        const footerImageDataUri = `data:image/jpeg;base64,${footerImageBase64}`;

        const headerTemp = `<div style="width:100%;"><div style="background: white; border-bottom: 2px solid #ccc; display: flex; justify-content: space-between; align-items: center; padding: 15px 30px; font-family: 'Times New Roman', serif; font-size: 12pt; color: #000;">
          <div style="display: flex; align-items: center;">
            <img src="${logoDataUri}" alt="Right Trademark Logo" style="height: 60px; width: auto;">
          </div>
          <div style="text-align: left; line-height: 1.4;">
            <div><span style="color: #ff0000; font-weight: bold;">Mobile :</span> +971 56 251 7290</div>
            <div><span style="color: #ff0000; font-weight: bold;">E-Mail :</span> sales@right-trademark.com</div>
            <div><span style="color: #ff0000; font-weight: bold;">Web :</span> www.right-trademark.com</div>
          </div>
        </div></div>`;

        const footerTemp = `
        <div style="width: 100%; padding: 0; margin: 0;">
          <img src="${footerImageDataUri}" style="width: 100%; height: auto; display: block;" />
        </div>`;

        const pdfBuffer = await page.pdf({
            format: 'A4',
            printBackground: true,
            displayHeaderFooter: true,
            margin: {
                top: '150px',
                bottom: '200px',
                left: '50px',
                right: '50px',
            },
            scale: 1,
            headerTemplate: headerTemp,
            footerTemplate: footerTemp,
        });


        await browser.close();

        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename=quotation.pdf`,
        });

        res.send(pdfBuffer);
    } catch (err) {
        console.error("❌ PDF generation failed:", err.message);
        console.error(err.stack); // show where it failed

        return res.status(500).json({
            message: err.message || "Failed to generate PDF",
            stack: err.stack,
        });
    }
}