const db = require("../config/db");

exports.addRating = (req, res) => {
  const { store_id, value } = req.body;

  if (!store_id || !value) {
    return res.status(400).json("All fields required ❌");
  }

  db.query(
    "INSERT INTO ratings (store_id, value) VALUES (?, ?)",
    [store_id, value],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json("Rating Added ✅");
    }
  );
};