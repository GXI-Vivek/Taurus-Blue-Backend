<<<<<<< HEAD
const Employee = require("../models/Employee");

const createEmployee = async (req, res) => {
    try {
        const { name, task, assignedCustomer, assignedBy } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Employee name is required"
            });
        }

        const employee = await Employee.create({
            name,
            task,
            assignedCustomer,
            assignedBy
        });

        return res.status(201).json({
            success: true,
            message: "Employee created successfully",
            data: employee
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getEmployees = async (req, res) => {
    try {
        const employees = await Employee.find()
            .populate("task")
            .populate("assignedCustomer")
            .populate("assignedBy");

        return res.status(200).json({
            success: true,
            message: "Employees fetched successfully",
            count: employees.length,
            data: employees
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSingleEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const employee = await Employee.findById(id)
            .populate("task")
            .populate("assignedCustomer")
            .populate("assignedBy");

        if (!employee) {
            return res.status(404).json({
                success: false,
                message: "Employee with the ID not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: employee
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedEmployee = await Employee.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedEmployee) {
            return res.status(404).json({
                success: false,
                message: "Employee not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Employee updated successfully",
            data: updatedEmployee
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedEmployee = await Employee.findByIdAndDelete(id);

        if (!deletedEmployee) {
            return res.status(404).json({
                success: false,
                message: "Employee with the following ID not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Employee deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createEmployee,
    getEmployees,
    getSingleEmployee,
    updateEmployee,
    deleteEmployee
};
=======
//Controller for employee
>>>>>>> e431e8c1bf6bd1a7821d4b5cb0cb795bc946677f
