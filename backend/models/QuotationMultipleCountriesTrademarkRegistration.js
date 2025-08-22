import mongoose from "mongoose";

const QuotationMultipleCountriesTrademarkRegistrationSchema = new mongoose.Schema({
    companyName: {
        type: String,
        required: true,
    }, 
    date: {
        type: String,
        required: true,
    },
    trademarkType: {
        type: String,
        required: true,
    },
    trademarkNumber: {
        type: String,
        required: true,
    },
    classNumber: {
        type: String,
        required: true,
    },
    countries: {
        type: [String],
        required: true,
    },
}, {
    timestamps: true 
});

const QuotationMultipleCountriesTrademarkRegistration = mongoose.model("Quotation_Multiple_Countries_Trademark_Registration", QuotationMultipleCountriesTrademarkRegistrationSchema);
export default QuotationMultipleCountriesTrademarkRegistration;