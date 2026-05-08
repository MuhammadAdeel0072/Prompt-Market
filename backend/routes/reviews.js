const express = require('express');
const router = express.Router();
const db = require('../db');

// Add review
router.post('/review', (req, res) => {
    const { promptId, userId, rating, comment } = req.body;

    if (!promptId || !userId || !rating || !comment) {
        return res.status(400).json({ success: false, message: "All fields are required", data: null });
    }

    if (rating < 1 || rating > 5) {
        return res.status(400).json({ success: false, message: "Rating must be between 1 and 5", data: null });
    }

    const sql = "INSERT INTO reviews (prompt_id, user_id, rating, comment) VALUES (?, ?, ?, ?)";
    db.query(sql, [promptId, userId, rating, comment], (err, result) => {
        if (err) {
            console.error("Add Review Error:", err);
            return res.status(500).json({ success: false, message: "Database error during review submission", data: null });
        }
        res.json({ success: true, message: "Review added successfully", data: { reviewId: result.insertId } });
    });
});

// Get reviews for a prompt
router.get('/reviews/:promptId', (req, res) => {
    const sql = `
        SELECT r.review_id, r.rating, r.comment, r.review_date, u.name 
        FROM reviews r 
        JOIN users u ON r.user_id = u.user_id 
        WHERE r.prompt_id = ? 
        ORDER BY r.review_date DESC
    `;
    db.query(sql, [req.params.promptId], (err, results) => {
        if (err) {
            console.error("Fetch Reviews Error:", err);
            return res.status(500).json({ success: false, message: "Database error", data: [] });
        }
        res.json({ success: true, message: "Reviews fetched successfully", data: results });
    });
});

module.exports = router;
