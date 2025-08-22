import mongoose from "mongoose";

const TrademarkTransferSchema = new mongoose.Schema({}, {
    collection: "trademark_transfer",
    strict: false
});

const TrademarkTransfer = mongoose.model("TrademarkTransfer", TrademarkTransferSchema);
export default TrademarkTransfer;   