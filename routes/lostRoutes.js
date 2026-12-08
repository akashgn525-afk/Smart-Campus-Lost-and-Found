
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// GET all lost items
router.get("/", (req, res) => {
    const sql = `
        SELECT * FROM lost_items
        ORDER BY item_id DESC
    `;

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        res.json(results);
    });
});

// POST a new lost item
router.post("/", (req, res) => {

    const {
        item_name,
        description,
        category,
        location,
        lost_date
    } = req.body;

    console.log("Lost item received:", req.body);

    if (!item_name || !description || !category || !location || !lost_date) {
        return res.status(400).json({
            message: "Please fill in all fields."
        });
    }

    const sql = `
        INSERT INTO lost_items
        (user_id, item_name, description, category, location, lost_date, status)
        VALUES (?, ?, ?, ?, ?, ?, 'Lost')
    `;

    db.query(
        sql,
        [1, item_name, description, category, location, lost_date],
        (err, result) => {

            if (err) {
                console.log("MySQL error:", err.message);

                return res.status(500).json({
                    message: err.message
                });
            }

            console.log("Lost item inserted:", result.insertId);

            res.status(201).json({
                message: "Lost item reported successfully!",
                item_id: result.insertId
            });
        }
    );
});

module.exports = router;
