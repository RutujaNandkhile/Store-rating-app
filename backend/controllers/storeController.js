const db = require("../config/db");

exports.getStores = (req, res) => {
  db.query(
    `SELECT s.*, IFNULL(AVG(r.rating),0) as avgRating 
     FROM stores s 
     LEFT JOIN ratings r ON s.id = r.store_id
     GROUP BY s.id`,
    (err, data) => {
      if (err) return res.status(500).json(err);
      res.json(data);
    }
  );
};

exports.addStore = (req, res) => {
  const { name, email, address } = req.body;
  const owner_id = req.user.id;

  db.query(
    "INSERT INTO stores (name,email,address,owner_id) VALUES (?,?,?,?)",
    [name, email, address, owner_id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Store Added ✅" });
    }
  );
};