    const express = require("express");
    const router = express.Router();
    const db = require("./db");
    const bcrypt = require("bcryptjs");
    const { generateToken } = require("./jwt");

    // 🟢 Register user
    router.post("/register", async (req, res) => {
    const { userName, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = "INSERT INTO users (userName, password) VALUES (?, ?)";
    db.query(sql, [userName, hashedPassword], (err) => {
        if (err) {
        if (err.code === "ER_DUP_ENTRY") {
            return res.status(400).json({
            error: "Username already exists",
            });
        }

        return res.status(500).json({
            error: "Register failed",
        });
        }

        res.json({
        message: "User registered successfully",
        });
    });
    });

    router.post("/login", (req, res) => {
    const { userName, password } = req.body || {};

    if (!userName || !password) {
        return res.status(400).json({ error: "Missing fields" });
    }

    const sql = "SELECT * FROM users WHERE userName = ?";

    db.query(sql, [userName], async (err, result) => {
        if (err) return res.status(500).json({ error: "Login error" });

        if (result.length === 0) {
        return res.status(401).json({ error: "User not found" });
        }

        const user = result[0];

        if (!user.password || typeof user.password !== "string") {
        return res.status(500).json({
            error: "Invalid password stored in DB",
        });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
        return res.status(401).json({ error: "Invalid password" });
        }

        const token = generateToken(user);

        res.json({
        message: "Login successful",
        token,
        user:{
            userId:user.userId,
            userName:user.userName
        }
        });
    });
    });
    module.exports = router;
