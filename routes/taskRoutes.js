const express = require("express");
const router = express.Router();
const {
    createTask,
    getTask,
    getSingleTask,
    updateTaskStatus,
    deleteTask
} = require("../controllers/taskController");

router.post("/", createTask);
router.get("/", getTask);
router.get("/:id", getSingleTask);
router.put("/:id", updateTaskStatus);
router.delete("/:id", deleteTask);

module.exports = router;
