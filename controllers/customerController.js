const Customer = require("./../models/Customer")

const createCustomer = async (req, res) => {
    try {
        const { name, orderDetails, assignedPartner } = req.body || {};

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Customer name is required"
            });
        }

        const customer = await Customer.create({
            name,
            orderDetails,
            assignedPartner
        });

        return res.status(201).json({
            success: true,
            message: "Customer created successfully",
            data: customer
        });
        
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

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
};

const getSingleCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const customer = await Customer.findById(id)
            .populate("orderDetails")
            .populate("assignedPartner");

        if (!customer) {
            return res.status(404).json({
                success: false,
                message: "Customer with the ID not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: customer
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedCustomer = await Customer.findByIdAndUpdate(
            id,
            req.body || {},
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedCustomer) {
            return res.status(404).json({
                success: false,
                message: "Customer not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Customer updated successfully",
            data: updatedCustomer
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteCustomer = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedCustomer = await Customer.findByIdAndDelete(id);

        if (!deletedCustomer) {
            return res.status(404).json({
                success: false,
                message: "Customer with the following ID not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Customer deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createCustomer,
    getCustomers,
    getSingleCustomer,
    updateCustomer,
    deleteCustomer
};