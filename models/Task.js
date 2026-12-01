
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
    taskName: {
        type: String,
        required: true
    },

    taskDetails: {
        type: String
    },

    currentStatus: {
        type: String,
        enum: ["Pending", "In Progress", "Completed"],
        default: "Pending"
    },

    qrCode: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "QRCode"
    }

}, { timestamps: true });

module.exports = mongoose.model("Task", taskSchema);
