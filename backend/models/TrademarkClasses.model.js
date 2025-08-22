import mongoose from "mongoose";

const TrademarkClassSchema = new mongoose.Schema({}, {
    collection: "trademark_classes",
    strict: false
});

const TrademarkClass = mongoose.model("TrademarkClass", TrademarkClassSchema);
export default TrademarkClass;
