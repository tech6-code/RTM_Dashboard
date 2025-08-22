import mongoose from "mongoose";

const TrademarkRegistrationSchema = new mongoose.Schema({}, {
    collection: "trademark_registration",
    strict: false
});

const TrademarkRegistration = mongoose.model("TrademarkRegistration", TrademarkRegistrationSchema);
export default TrademarkRegistration;   