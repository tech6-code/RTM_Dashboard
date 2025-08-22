import mongoose from "mongoose";

const QuotationTrademarkRegistrationSchema = new mongoose.Schema({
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
    country: {
        type: String,
        required: true,
    },
}, {
    timestamps: true 
});

const QuotationTrademarkRegistration = mongoose.model("Quotation_Trademark_Registration", QuotationTrademarkRegistrationSchema);
export default QuotationTrademarkRegistration;