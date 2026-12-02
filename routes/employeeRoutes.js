const express = require("express");
const router = express.Router();
const {
    createEmployee,
    getEmployees,
    getSingleEmployee,
    updateEmployee,
    deleteEmployee
} = require("../controllers/employeeController");

router.post("/", createEmployee);
router.get("/", getEmployees);
router.get("/:id", getSingleEmployee);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);

module.exports = router;
