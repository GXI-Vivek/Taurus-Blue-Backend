
const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    orderDetails: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task"
    },

    assignedPartner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee"
    }

}, { timestamps: true });

module.exports = mongoose.model("Customer", customerSchema);
