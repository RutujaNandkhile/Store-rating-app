const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.post("/ratings", (req, res) => {
  const { store_id, value } = req.body;

  if (!store_id || value === 0) {
    return res.status(400).json("All fields required ❌");
  }

  const sql = "INSERT INTO ratings (store_id, value) VALUES (?, ?)";

  db.query(sql, [store_id, value], (err) => {
    if (err) {
      console.log(err);
      return res.status(500).json("DB Error");
    }

    res.json({ message: "Rating added ✅" });
  });
});

module.exports = router;