<<<<<<< HEAD
const Employer = require("../models/Employer");

const createEmployer = async (req, res) => {
    try {
        const { name, designation, assignedTask, assignedTo } = req.body;

        if (!name) {
            return res.status(400).json({
                success: false,
                message: "Employer name is required"
            });
        }

        const employer = await Employer.create({
            name,
            designation,
            assignedTask,
            assignedTo
        });

        return res.status(201).json({
            success: true,
            message: "Employer created successfully",
            data: employer
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getEmployers = async (req, res) => {
    try {
        const employers = await Employer.find()
            .populate("assignedTask")
            .populate("assignedTo");

        return res.status(200).json({
            success: true,
            message: "Employers fetched successfully",
            count: employers.length,
            data: employers
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSingleEmployer = async (req, res) => {
    try {
        const { id } = req.params;
        const employer = await Employer.findById(id)
            .populate("assignedTask")
            .populate("assignedTo");

        if (!employer) {
            return res.status(404).json({
                success: false,
                message: "Employer with the ID not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: employer
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateEmployer = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedEmployer = await Employer.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedEmployer) {
            return res.status(404).json({
                success: false,
                message: "Employer not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Employer updated successfully",
            data: updatedEmployer
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteEmployer = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedEmployer = await Employer.findByIdAndDelete(id);

        if (!deletedEmployer) {
            return res.status(404).json({
                success: false,
                message: "Employer with the following ID not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Employer deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createEmployer,
    getEmployers,
    getSingleEmployer,
    updateEmployer,
    deleteEmployer
};
=======
//Controller for employer
>>>>>>> e431e8c1bf6bd1a7821d4b5cb0cb795bc946677f
