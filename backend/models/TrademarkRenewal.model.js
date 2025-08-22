import mongoose from "mongoose";

const TrademarkRenewalSchema = new mongoose.Schema({}, {
    collection: "trademark_renewal",
    strict: false
});

const TrademarkRenewal = mongoose.model("TrademarkRenewal", TrademarkRenewalSchema);
export default TrademarkRenewal;