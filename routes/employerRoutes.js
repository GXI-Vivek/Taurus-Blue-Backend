const express = require("express");
const router = express.Router();
const {
    createEmployer,
    getEmployers,
    getSingleEmployer,
    updateEmployer,
    deleteEmployer
} = require("../controllers/employerController");

router.post("/", createEmployer);
router.get("/", getEmployers);
router.get("/:id", getSingleEmployer);
router.put("/:id", updateEmployer);
router.delete("/:id", deleteEmployer);

module.exports = router;
