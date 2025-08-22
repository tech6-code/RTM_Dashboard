import mongoose from "mongoose";

const TrademarkModificationSchema = new mongoose.Schema({}, {
    collection: "trademark_modification",
    strict: false
});

const TrademarkModification = mongoose.model("TrademarkModification", TrademarkModificationSchema);
export default TrademarkModification;   