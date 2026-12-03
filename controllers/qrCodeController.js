const QRCode = require("./../models/QRCode");

const createQRCode = async (req, res) => {
    try {
        const { task, link, status } = req.body || {};

        if (!task || !link) {
            return res.status(400).json({
                success: false,
                message: "Task and link are required"
            });
        }

        const qrCode = await QRCode.create({
            task,
            link,
            status
        });

        return res.status(201).json({
            success: true,
            message: "QRCode created successfully",
            data: qrCode
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getQRCodes = async (req, res) => {
    try {
        const qrCodes = await QRCode.find().populate("task");

        return res.status(200).json({
            success: true,
            message: "QRCodes fetched successfully",
            count: qrCodes.length,
            data: qrCodes
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const getSingleQRCode = async (req, res) => {
    try {
        const { id } = req.params;
        const qrCode = await QRCode.findById(id).populate("task");

        if (!qrCode) {
            return res.status(404).json({
                success: false,
                message: "QRCode with the ID not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: qrCode
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const updateQRCode = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedQRCode = await QRCode.findByIdAndUpdate(
            id,
            req.body || {},
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedQRCode) {
            return res.status(404).json({
                success: false,
                message: "QRCode not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "QRCode updated successfully",
            data: updatedQRCode
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteQRCode = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedQRCode = await QRCode.findByIdAndDelete(id);

        if (!deletedQRCode) {
            return res.status(404).json({
                success: false,
                message: "QRCode with the following ID not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "QRCode deleted successfully"
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    createQRCode,
    getQRCodes,
    getSingleQRCode,
    updateQRCode,
    deleteQRCode
};
