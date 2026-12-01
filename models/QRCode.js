
const mongoose = require("mongoose");

const qrcodeSchema = new mongoose.Schema({
    task: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task",
        required: true
    },

    link: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: ["Active", "Inactive"],
        default: "Active"
    }

}, { timestamps: true });

module.exports = mongoose.model("QRCode", qrcodeSchema);
