const express = require("express");
const router = express.Router();
const {
    createQRCode,
    getQRCodes,
    getSingleQRCode,
    updateQRCode,
    deleteQRCode
} = require("../controllers/qrCodeController");

router.post("/", createQRCode);
router.get("/", getQRCodes);
router.get("/:id", getSingleQRCode);
router.put("/:id", updateQRCode);
router.delete("/:id", deleteQRCode);

module.exports = router;
