
const mongoose = require("mongoose");

const employerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    designation: {
        type: String,
        enum: ["Owner", "Manager"],
        default: "Manager"
    },

    assignedTask: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task"
    },

    assignedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employee"
    }

}, { timestamps: true });

module.exports = mongoose.model("Employer", employerSchema);
