const db = require("../config/db");

// ✅ Dashboard
exports.getDashboard = (req, res) => {
  db.query("SELECT COUNT(*) AS users FROM users", (e1, u) => {
    db.query("SELECT COUNT(*) AS stores FROM stores", (e2, s) => {
      db.query("SELECT COUNT(*) AS ratings FROM ratings", (e3, r) => {
        res.json({
          users: u[0].users,
          stores: s[0].stores,
          ratings: r[0].ratings,
        });
      });
    });
  });
};

// ✅ Get Users
exports.getUsers = (req, res) => {
  db.query("SELECT id,name,email,address,role FROM users", (err, data) => {
    if (err) return res.status(500).json(err);
    res.json(data);
  });
};

// ✅ Add User (Admin can create any role)
exports.addUser = (req, res) => {
  const { name, email, password, address, role } = req.body;
  const bcrypt = require("bcrypt");

  bcrypt.hash(password, 10).then((hash) => {
    db.query(
      "INSERT INTO users (name,email,password,address,role) VALUES (?,?,?,?,?)",
      [name, email, hash, address, role],
      (err) => {
        if (err) return res.status(500).json(err);
        res.json({ msg: "User Added ✅" });
      }
    );
  });
};