const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ✅ REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password, address } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ msg: "All fields required" });
    }

    // ✅ NAME VALIDATION
    if (name.length < 20 || name.length > 60) {
      return res.status(400).json({
        msg: "Name must be between 20 to 60 characters"
      });
    }

    // ✅ PASSWORD VALIDATION
    const strongPassword = /^(?=.*[A-Z])(?=.*[!@#$%^&*])/;

    if (password.length < 8 || password.length > 16) {
      return res.status(400).json({
        msg: "Password must be 8–16 characters"
      });
    }

    if (!strongPassword.test(password)) {
      return res.status(400).json({
        msg: "Password must contain 1 uppercase & 1 special character"
      });
    }

    // ✅ CHECK USER EXISTS
    db.query(
      "SELECT * FROM users WHERE email=?",
      [email],
      async (err, data) => {
        if (err) return res.status(500).json(err);

        if (data.length > 0) {
          return res.status(400).json({ msg: "User already exists" });
        }

        const hashed = await bcrypt.hash(password, 10);

        db.query(
          "INSERT INTO users (name,email,password,address,role) VALUES (?,?,?,?,?)",
          [name, email, hashed, address, "USER"],
          (err) => {
            if (err) return res.status(500).json(err);

            res.json({ msg: "Registered Successfully ✅" });
          }
        );
      }
    );
  } catch (err) {
    res.status(500).json(err);
  }
};

// ✅ LOGIN
exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query(
    "SELECT * FROM users WHERE email=?",
    [email],
    async (err, data) => {
      if (err) return res.status(500).json(err);

      if (data.length === 0)
        return res.status(400).json({ msg: "User not found" });

      const user = data[0];

      const match = await bcrypt.compare(password, user.password);

      if (!match)
        return res.status(400).json({ msg: "Wrong password" });

      const token = jwt.sign(
        { id: user.id, role: user.role },
        "secret",
        { expiresIn: "1d" }
      );

      res.json({ token, role: user.role });
    }
  );
};