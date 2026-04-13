const router = require("express").Router();
const auth = require("../middleware/auth");
const role = require("../middleware/role");

const {
  getDashboard,
  getUsers,
  addUser,
} = require("../controllers/adminController");

// Only ADMIN access
router.get("/dashboard", auth, role(["ADMIN"]), getDashboard);
router.get("/users", auth, role(["ADMIN"]), getUsers);
router.post("/users", auth, role(["ADMIN"]), addUser);

module.exports = router;