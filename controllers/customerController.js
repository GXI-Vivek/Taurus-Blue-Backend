
const Customer = require("../models/customerModel.js")

const getCustomers = async (req, res) => {
    try {
        const customers = await Customer.find()
            .populate("orderDetails")
            .populate("assignedPartner");

        return res.status(200).json({
            success: true,
            message: "Customers fetched successfully",
            count: customers.length,
            data: customers
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}
