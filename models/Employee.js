
const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    task: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Task"
    },

    assignedCustomer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer"
    },

    assignedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Employer"
    }

}, { timestamps: true });

module.exports = mongoose.model("Employee", employeeSchema);
