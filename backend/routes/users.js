const express = require('express');
const router = express.Router();
const db = require('../db');

// Register user
router.post('/register', (req, res) => {
    const { name, email, password, role } = req.body;

    // Validation
    if (!name || !email || !password || !role) {
        return res.status(400).json({ 
            success: false, 
            message: "All fields (name, email, password, role) are required",
            data: null
        });
    }

    if (password.length < 6) {
        return res.status(400).json({ 
            success: false, 
            message: "Password must be at least 6 characters",
            data: null
        });
    }

    const sql = "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)";
    db.query(sql, [name, email, password, role.toLowerCase()], (err, result) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ 
                    success: false, 
                    message: "Email already exists",
                    data: null
                });
            }
            console.error("Register Error:", err);
            return res.status(500).json({ 
                success: false, 
                message: "Database error during registration",
                data: null
            });
        }
        
        res.json({ 
            success: true, 
            message: "User registered successfully", 
            data: { userId: result.insertId } 
        });
    });
});

// Login user
router.post('/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ 
            success: false, 
            message: "Email and password are required",
            data: null
        });
    }

    const sql = "SELECT user_id, name, email, role FROM users WHERE email = ? AND password = ?";
    db.query(sql, [email, password], (err, results) => {
        if (err) {
            console.error("Login Error:", err);
            return res.status(500).json({ 
                success: false, 
                message: "Database error during login",
                data: null
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password",
                data: null
            });
        }

        res.json({
            success: true,
            message: "Login successful",
            data: results[0]
        });
    });
});

module.exports = router;
