const express = require("express");
const router = express.Router(); // ✅ REQUIRED
const db = require("../config/db");

// GET ALL STORES
router.get("/", (req, res) => {
  const sql = `
    SELECT 
      stores.id,
      stores.name,
      stores.address,
      COUNT(ratings.id) AS total_ratings,
      COALESCE(AVG(ratings.value), 0) AS avg_rating
    FROM stores
    LEFT JOIN ratings 
      ON stores.id = ratings.store_id
    GROUP BY stores.id
  `;

  db.query(sql, (err, data) => {
    if (err) {
      console.log("SQL ERROR:", err);
      return res.status(500).json(err);
    }
    res.json(data);
  });
});

module.exports = router; // ✅ EXPORT