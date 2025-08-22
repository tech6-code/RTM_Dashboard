import mongoose from "mongoose";

const QuotationInternationalCartSchema = new mongoose.Schema({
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
    }
}, {
    timestamps: true 
});

const QuotationInternationalCart = mongoose.model("Quotation_InternationalCart", QuotationInternationalCartSchema);
export default QuotationInternationalCart;