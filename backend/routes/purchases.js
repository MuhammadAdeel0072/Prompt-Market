const express = require('express');
const router = express.Router();
const db = require('../db');

// Buy a prompt
router.post('/buy', (req, res) => {
    const { userId, promptId } = req.body;

    if (!userId || !promptId) {
        return res.status(400).json({ success: false, message: "User ID and Prompt ID are required", data: null });
    }

    // Check for duplicate purchase
    const checkSql = "SELECT * FROM purchases WHERE buyer_id = ? AND prompt_id = ?";
    db.query(checkSql, [userId, promptId], (err, results) => {
        if (err) return res.status(500).json({ success: false, message: "Database error during check", data: null });
        
        if (results.length > 0) {
            return res.status(400).json({ success: false, message: "You already own this prompt", data: null });
        }

        const sql = "INSERT INTO purchases (buyer_id, prompt_id) VALUES (?, ?)";
        db.query(sql, [userId, promptId], (err, result) => {
            if (err) {
                console.error("Purchase Error:", err);
                return res.status(500).json({ success: false, message: "Database error during purchase", data: null });
            }
            res.json({ success: true, message: "Prompt purchased successfully", data: { purchaseId: result.insertId } });
        });
    });
});

// Get user purchases (Buyer History)
router.get('/purchases/:userId', (req, res) => {
    const sql = `
        SELECT p.purchase_id, p.purchase_date, pr.prompt_id, pr.title, pr.price, u.name as creator
        FROM purchases p 
        JOIN prompts pr ON p.prompt_id = pr.prompt_id 
        JOIN users u ON pr.creator_id = u.user_id
        WHERE p.buyer_id = ?
        ORDER BY p.purchase_date DESC
    `;
    db.query(sql, [req.params.userId], (err, results) => {
        if (err) {
            console.error("Fetch Purchases Error:", err);
            return res.status(500).json({ success: false, message: "Database error", data: [] });
        }
        res.json({ success: true, message: "Purchases fetched successfully", data: results });
    });
});

// Get creator sales (Creator Earnings)
router.get('/sales/:creatorId', (req, res) => {
    const sql = `
        SELECT p.purchase_id, p.purchase_date, pr.title, pr.price, u.name as buyer
        FROM purchases p
        JOIN prompts pr ON p.prompt_id = pr.prompt_id
        JOIN users u ON p.buyer_id = u.user_id
        WHERE pr.creator_id = ?
        ORDER BY p.purchase_date DESC
    `;
    db.query(sql, [req.params.creatorId], (err, results) => {
        if (err) {
            console.error("Sales Error:", err);
            return res.status(500).json({ success: false, message: "Database error", data: [] });
        }
        res.json({ success: true, message: "Sales fetched successfully", data: results });
    });
});

module.exports = router;
