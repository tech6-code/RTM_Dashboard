import puppeteer from "puppeteer";
import ejs from "ejs";
import path from "path";
import fs from "fs";
import { dirname } from 'path';
import { fileURLToPath } from 'url';

// Models
import TrademarkRegistration from "../models/TrademarkRegistration.model.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

export const multipleCountriesPdfGenerator = async (req, res) => {
    try {
        const { countries, trademarkType, companyName, trademarkNumber, date, classNumber } = req.quotation;
        console.log(req.quotation);

        // fetch the countries related all the information based on structureType
        const countriesData = await TrademarkRegistration.find({
            structureType: "simple",
            countryName: { $in: countries },
        })
        console.log("Countries Data:", countriesData);

        // choose the template
        const templatePath = path.join(__dirname, '../templates', 'multiplecountries_registration.ejs');

        const registrationData = countriesData.map(item => ({
            country: item.countryName,
            fee: item.fee,
            time: item.timePeriod
        }));

        const totalCost = registrationData.reduce((sum, item) => sum + item.fee, 0);
        const grandTotal = totalCost * trademarkNumber * classNumber;

        // send to ejs
        const html = await ejs.renderFile(templatePath, {
            companyName,
            date,
            trademarkNumber,
            classNumber,
            registrationData,
            totalCost,
            grandTotal
        })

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