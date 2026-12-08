
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// Find possible matches for lost items
router.get("/:id", (req, res) => {
    const lostId = req.params.id;

    const sql = `
        SELECT
            l.item_name AS lost_item,
            l.category AS lost_category,
            l.location AS lost_location,
            f.found_id,
            f.item_name AS found_item,
            f.category AS found_category,
            f.location AS found_location,
            f.found_date,
            f.status
        FROM lost_items l
        JOIN found_items f
            ON LOWER(TRIM(l.item_name)) = LOWER(TRIM(f.item_name))
            AND LOWER(TRIM(l.category)) = LOWER(TRIM(f.category))
        WHERE l.item_id = ?
        AND f.status = 'Found'
        ORDER BY f.found_id DESC
    `;

    db.query(sql, [lostId], (err, results) => {
        if (err) {
            return res.status(500).json({
                message: err.message
            });
        }

        res.json({
            message: results.length > 0
                ? "Possible matches found!"
                : "No matching items found.",
            matches: results
        });
    });
});

module.exports = router;
