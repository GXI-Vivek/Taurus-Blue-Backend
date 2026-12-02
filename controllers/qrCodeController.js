<<<<<<< HEAD
const QRCode = require("../models/QRCode");

const createQRCode = async (req, res) => {
    try {
        const { task, link, status } = req.body;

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
            req.body,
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
=======
//Controller for qrCode
const qrCode=require("../models/QRCode")
const Task=require("../models/Task")
const qrCode=require('qrcode')
const crypto=require('crypto')
const QRCode = require("../models/QRCode")

const generateQRCode=async(req,res)=>{
    try{
        const {taskId}=req.body

        if(!taskId)
        {
            return res.status(400).json({
                success:false,
                message:"Task ID is required"
            })
        }

        const task=await Task.findById(taskId)
        const uniqueId=crypto.randomUUID()
        const link=`http://localhost:5000/api/qrcodes/scan/${uniqueId}`
        const newQrCode=await QRCode.create({
            task:task._id,
            link:link,
            status:'Active'
        })

        return res.status(201).json({
            success: true,
            message: "QR Code generated successfully",
            data: {
                qrCode: newQrCode,
                qrImage: qrImage
            }
        });

    }catch(error)
    {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getQRbyId=async(req,res)=>{
    try{
        const qrCode= await QRCode.findById(req.params.id).populate('task')
        
        if(!qrCode)
        {
            return res.status(404).json({
                success:false,
                message:"QR Code not found"
            })
        }

        return res.status(200).json({
            success:true,
            data:qrCode
        })
    }catch(error)
    {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const getAllQRCodes = async(req,res)=>{
    try{   
        const qrCodes = await QRCode.find().populate('task')
        return res.status(200).json({
            success:true,
            count:qrCodes.length,
            data:qrCodes
        })
    }catch(error)
    {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

const deactivateQRCode=async(req,res)=>{
   try{
        const qrCode = await QRCode.findByIdAndUpdate(req.params.id, {status:'Inactive'}, {new:true})
        if(!qrCode)
        {
            return res.status(404).json({
                success:false,
                message:"QR Code not found"
            })
        }
        return res.status(200).json({
            success:true,
            message:"QR Code deactivated successfully",
            data:qrCode
        })
    }catch(error)
    {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}

module.exports={generateQRCode, getQRbyId ,getAllQRCodes, deactivateQRCode}
>>>>>>> e431e8c1bf6bd1a7821d4b5cb0cb795bc946677f
