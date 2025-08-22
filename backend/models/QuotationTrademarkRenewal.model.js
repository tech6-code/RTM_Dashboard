import mongoose from "mongoose";

const QuotationTrademarkRenewalSchema = new mongoose.Schema({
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
    }
}, {
    timestamps: true 
});

const QuotationTrademarkRenewal = mongoose.model("Quotation_Trademark_Renewal", QuotationTrademarkRenewalSchema);
export default QuotationTrademarkRenewal;