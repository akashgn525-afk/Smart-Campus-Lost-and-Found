
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all found items
router.get("/all", (req, res) => {
    const sql = `
        SELECT * FROM found_items
        ORDER BY found_id DESC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.json(results);
    });
});

// POST a new found item
router.post("/", (req, res) => {
    const {
        item_name,
        description,
        category,
        location,
        found_date
    } = req.body;

    if (!item_name || !description || !category ||
        !location || !found_date) {
        return res.status(400).json({
            message: "Please fill in all fields."
        });
    }

    const sql = `
        INSERT INTO found_items
        (user_id, item_name, description, category,
         location, found_date, status)
        VALUES (?, ?, ?, ?, ?, ?, 'Found')
    `;

    db.query(
        sql,
        [1, item_name, description, category, location, found_date],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: err.message
                });
            }

            res.status(201).json({
                message: "Found item reported successfully!",
                found_id: result.insertId
            });
        }
    );
});

// UPDATE found item status
router.put("/:id/status", (req, res) => {
    const { status } = req.body;
    const foundId = req.params.id;

    if (!["Found", "Returned"].includes(status)) {
        return res.status(400).json({
            message: "Invalid status."
        });
    }

    const sql = `
        UPDATE found_items
        SET status = ?
        WHERE found_id = ?
    `;

    db.query(sql, [status, foundId], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Found item not found."
            });
        }

        res.json({
            message: "Item status updated successfully!"
        });
    });
});

module.exports = router;
