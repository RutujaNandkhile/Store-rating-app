const db = require("../config/db");

// Users who rated my store
exports.getRatings = (req, res) => {
  const ownerId = req.user.id;

  db.query(
    `SELECT u.name, r.rating 
     FROM ratings r
     JOIN stores s ON r.store_id = s.id
     JOIN users u ON r.user_id = u.id
     WHERE s.owner_id=?`,
    [ownerId],
    (err, data) => {
      if (err) return res.status(500).json(err);
      res.json(data);
    }
  );
};

// Average rating
exports.getAvg = (req, res) => {
  const ownerId = req.user.id;

  db.query(
    `SELECT AVG(r.rating) as avg 
     FROM ratings r
     JOIN stores s ON r.store_id = s.id
     WHERE s.owner_id=?`,
    [ownerId],
    (err, data) => {
      res.json(data[0]);
    }
  );
};