const db = require("../config/db");
const bcrypt = require("bcrypt");

exports.updatePassword = async (req, res) => {
  const { password } = req.body;
  const userId = req.user.id;

  const hash = await bcrypt.hash(password, 10);

  db.query(
    "UPDATE users SET password=? WHERE id=?",
    [hash, userId],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ msg: "Password Updated ✅" });
    }
  );
};