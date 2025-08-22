import * as fs from "fs";
import path from "path";
import ejs from "ejs";
import mime from 'mime-types';
import puppeteer from "puppeteer";
import { dirname } from 'path';
import { fileURLToPath } from 'url';

// Import Model
import TrademarkClass from "../models/TrademarkClasses.model.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

export const searchProposalPdfGenerator = async (req, res) => {
    try {
        const form = req.proposalData;

        // Fetch the selected class description
        const classDoc = await TrademarkClass.findOne({ className: form.trademarkClasses }).lean();
        const classDescription = classDoc ? classDoc.classDescription : "";
        console.log("classDescription: ", classDescription);

        // Read and convert uploaded file to base64 if exists
        let brandLogoBase64 = "";
        if (form.brandLogoPath) {
            const filePath = path.resolve(form.brandLogoPath);
            const fileBuffer = await fs.promises.readFile(filePath);
            const mimeType = mime.lookup(filePath) || "application/octet-stream";

            brandLogoBase64 = `data:${mimeType};base64,${fileBuffer.toString("base64")}`;
        }

        console.log("brandLogoBase64 Preview:", brandLogoBase64?.slice(0, 100));

        // Combine data for the template
        const templateData = {
            companyName: form.companyName,
            applicantName: form.applicantName,
            brandName: form.brandName,
            date: form.date.toISOString().split("T")[0], // YYYY-MM-DD
            trademarkClass: form.trademarkClasses,
            classDescription,
            country: form.country,
            businessActivities: form.businessActivities,
            address: form.address,
            brandLogoBase64,
        };

        // Render EJS template into HTML
        const templatePath = path.join(process.cwd(), "templates", "search_proposal.ejs");
        const html = await ejs.renderFile(templatePath, templateData);

        // Launch Puppeteer to generate PDF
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

        // Send the PDF to the client
        res.set({
            "Content-Type": "application/pdf",
            "Content-Disposition": `attachment; filename=search-proposal-${Date.now()}.pdf`,
        });

        res.send(pdfBuffer);
    } catch (err) {
        console.error("PDF generation error:", err);
        res.status(500).json({ error: "Failed to generate PDF" });
    }
} 