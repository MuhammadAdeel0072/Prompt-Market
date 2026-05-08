const express = require('express');
const router = express.Router();
const db = require('../db');

// Get all prompts
router.get('/prompts', (req, res) => {
    const sql = `
        SELECT p.prompt_id, p.title, p.description, p.price, p.category, p.creator_id, u.name as creator 
        FROM prompts p 
        LEFT JOIN users u ON p.creator_id = u.user_id 
        ORDER BY p.prompt_id DESC
    `;
    db.query(sql, (err, results) => {
        if (err) {
            console.error("Fetch Prompts Error:", err);
            return res.status(500).json({
                success: false,
                message: "Database error while fetching prompts",
                data: []
            });
        }

        res.json({
            success: true,
            message: "Prompts fetched successfully",
            data: results
        });
    });
});

// Get single prompt
router.get('/prompts/:id', (req, res) => {
    const sql = `
        SELECT p.prompt_id, p.title, p.description, p.price, p.category, p.creator_id, u.name as creator 
        FROM prompts p 
        LEFT JOIN users u ON p.creator_id = u.user_id 
        WHERE p.prompt_id = ?
    `;
    db.query(sql, [req.params.id], (err, results) => {
        if (err) {
            console.error("Fetch Prompt Error:", err);
            return res.status(500).json({ success: false, message: "Database error", data: null });
        }
        if (results.length === 0) {
            return res.status(404).json({ success: false, message: "Prompt not found", data: null });
        }
        res.json({
            success: true,
            message: "Prompt fetched successfully",
            data: results[0]
        });
    });
});

// Add new prompt (Creator only)
router.post('/prompts', (req, res) => {
    const { title, description, price, category, creator_id } = req.body;

    // Validation
    if (!title || !description || !price || !category || !creator_id) {
        return res.status(400).json({ success: false, message: "All fields are required", data: null });
    }

    if (isNaN(price) || price <= 0) {
        return res.status(400).json({ success: false, message: "Price must be a number greater than 0", data: null });
    }

    const sql = "INSERT INTO prompts (title, description, price, category, creator_id) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [title, description, price, category, creator_id], (err, result) => {
        if (err) {
            console.error("Add Prompt Error:", err);
            return res.status(500).json({ success: false, message: "Database error while creating prompt", data: null });
        }
        res.json({ 
            success: true, 
            message: "Prompt added successfully", 
            data: { promptId: result.insertId } 
        });
    });
});

// Update prompt
router.put('/prompts/:id', (req, res) => {
    const { title, description, price, category } = req.body;
    const promptId = req.params.id;

    if (!title || !description || !price || !category) {
        return res.status(400).json({ success: false, message: "All fields are required", data: null });
    }

    if (isNaN(price) || price <= 0) {
        return res.status(400).json({ success: false, message: "Price must be a number greater than 0", data: null });
    }

    const sql = "UPDATE prompts SET title = ?, description = ?, price = ?, category = ? WHERE prompt_id = ?";
    db.query(sql, [title, description, price, category, promptId], (err, result) => {
        if (err) {
            console.error("Update Prompt Error:", err);
            return res.status(500).json({ success: false, message: "Database error during update", data: null });
        }
        res.json({ success: true, message: "Prompt updated successfully", data: null });
    });
});

// Delete prompt
router.delete('/prompts/:id', (req, res) => {
    const sql = "DELETE FROM prompts WHERE prompt_id = ?";
    db.query(sql, [req.params.id], (err, result) => {
        if (err) {
            console.error("Delete Prompt Error:", err);
            return res.status(500).json({ success: false, message: "Database error during deletion", data: null });
        }
        res.json({ success: true, message: "Prompt deleted successfully", data: null });
    });
});

module.exports = router;
