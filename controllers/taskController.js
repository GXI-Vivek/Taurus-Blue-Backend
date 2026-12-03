const Task = require('./../models/Task')

const createTask = async (req, res) => {
    try {
        const { taskName, taskDetails, currentStatus, qrCode } = req.body || {}

        if (!taskName || !taskDetails) {
            return res.status(400).json({
                success: false,
                message: "Task name and details are required"
            })
        }

        const task = await Task.create({
            taskName, taskDetails, currentStatus, qrCode
        })

        return res.status(201).json({
            success: true,
            message: "Task created successfully",
            data: task
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getTask = async (req, res) => {
    try {
        const tasks = await Task.find()

        return res.status(200).json({
            success: true,
            message: "data fetched successfully",
            count: tasks.length,
            data: tasks
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getSingleTask = async (req, res) => {
    try {
        const { id } = req.params
        const task = await Task.findById(id)

        if (!task) {
            return res.status(404).json(
                {
                    success: false,
                    message: "task with the ID not found"
                }
            )
        }

        return res.status(200).json({
            success: true,
            data: task
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const updateTaskStatus = async (req, res) => {
    try {
        const { id } = req.params
        const updatedTask = await Task.findByIdAndUpdate(
            id,
            req.body || {},
            {
                new: true,
                runValidators: true
            }
        )

        if (!updatedTask) {
            return res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Task updated successfully",
            data: updatedTask
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const deleteTask = async (req, res) => {
    try {
        const { id } = req.params
        const deletedTask = await Task.findByIdAndDelete(id)
        if (!deletedTask) {
            return res.status(404).json({
                success: false,
                message: "Task with the following ID not found"
            })
        }

        return res.status(200).json({
            success: true,
            message: "Task Deleted Successfully"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = { createTask, getTask, getSingleTask, updateTaskStatus, deleteTask }