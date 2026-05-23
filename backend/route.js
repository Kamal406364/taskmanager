const express = require('express');
const router = express.Router();
const db = require('./db');

const { verifyToken } = require('./jwt');


// =======================
// 🏠 HOME
// =======================
router.get("/", (req, res) => {
    res.send("Welcome to the Task Management API");
});


// =======================
// 📌 GET TASKS (LOGIN REQUIRED)
// =======================
router.get("/allTasks", verifyToken, (req, res) => {

    const userId = req.user.userId;   // 🔐 FROM TOKEN (NOT PARAM)

    const sql = "SELECT * FROM task WHERE userId = ?";

    db.query(sql, [userId], (err, result) => {
        if (err) return res.status(500).json({ error: "Error fetching tasks" });
        res.json(result);
    });
});


// =======================
// ➕ ADD TASK (LOGIN REQUIRED)
// =======================
router.post("/addTask", verifyToken, (req, res) => {

    const userId = req.user.userId;
    const { title, description } = req.body;

    const sql = "INSERT INTO task (userId, title, description) VALUES (?, ?, ?)";

    db.query(sql, [userId, title, description], (err) => {
        if (err) return res.status(500).json({ error: "Error adding task" });
        res.json({ message: "Task added successfully" });
    });
});


// =======================
// ❌ DELETE TASK (LOGIN REQUIRED)
// =======================
router.delete("/deleteTask/:taskId", verifyToken, (req, res) => {

    const { taskId } = req.params;
    const userId = req.user.userId;

    const sql = "DELETE FROM task WHERE taskId = ? AND userId = ?";

    db.query(sql, [taskId, userId], (err, result) => {
        if (err) return res.status(500).json({ error: "Error deleting task" });

        if (result.affectedRows === 0) {
            return res.status(403).json({ error: "Not allowed to delete this task" });
        }

        res.json({ message: "Task deleted successfully" });
    });
});


// =======================
// ✏️ UPDATE TASK (LOGIN REQUIRED)
// =======================
router.put("/updateTask/:taskId", verifyToken, (req, res) => {

    const { taskId } = req.params;
    const { status } = req.body;
    const userId = req.user.userId;

    const sql = `
        UPDATE task 
        SET status = ?
        WHERE taskId = ? AND userId = ?
    `;

    db.query(sql, [status, taskId, userId], (err, result) => {
        if (err) return res.status(500).json({ error: "Error updating task" });

        if (result.affectedRows === 0) {    
            return res.status(403).json({ error: "Not allowed to update this task" });
        }

        res.json({ message: "Task updated successfully" });
    });
});


// =======================
// ⏳ PENDING TASKS (LOGIN REQUIRED)
// =======================
router.get("/pendingTasks", verifyToken, (req, res) => {

    const userId = req.user.userId;

    const sql = `
        SELECT u.userName, t.taskId, t.title
        FROM users u
        JOIN task t ON u.userId = t.userId
        WHERE t.status = 'pending' AND t.userId = ?
    `;

    db.query(sql, [userId], (err, result) => {
        if (err) return res.status(500).json({ error: "Error fetching pending tasks" });
        res.json(result);
    });
});


// =======================
// 🔍 GET SINGLE TASK
// =======================
router.get("/task/:taskId", verifyToken, (req, res) => {

    const { taskId } = req.params;
    const userId = req.user.userId;

    const sql = "SELECT * FROM task WHERE taskId = ? AND userId = ?";

    db.query(sql, [taskId, userId], (err, result) => {
        if (err) return res.status(500).json({ error: "Error fetching task details" });

        res.json(result);
    });
});

module.exports = router;