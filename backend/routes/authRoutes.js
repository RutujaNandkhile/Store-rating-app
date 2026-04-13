const router = require("express").Router();

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  // dummy login
  if (email === "admin@gmail.com") {
    return res.json({ token: "123", role: "ADMIN" });
  } else {
    return res.json({ token: "123", role: "USER" });
  }
});

module.exports = router;