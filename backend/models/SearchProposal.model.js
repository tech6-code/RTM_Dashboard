import mongoose from "mongoose";

const SearchProposalSchema = new mongoose.Schema(
    {
        companyName: {
            type: String,
            required: true,
            trim: true,
        },
        applicantName: {
            type: String,
            trim: true,
        },
        brandLogoPath: {
            type: String, // This will store the uploaded file path from multer
        },
        brandName: {
            type: String,
            required: true,
            trim: true,
        },
        date: {
            type: Date,
            required: true,
        },
        trademarkClasses: {
            type: String,
            required: true,
        },
        country: {
            type: String,
            required: true,
        },
        businessActivities: {
            type: String,
            required: true,
        },
        address: {
            type: String,
            required: true,
        },
    },
    {
        timestamps: true, // Adds createdAt and updatedAt fields
    }
);

const SearchProposal = mongoose.model("SearchProposal", SearchProposalSchema);
export default SearchProposal;
