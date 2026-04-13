const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/authRoutes"));

// app.use("/ratings", require("./routes/ratingRoutes"));
// routes

const storeRoutes = require("./routes/store-routes");
const ratingRoutes = require("./routes/ratings");

app.use("/api/stores", storeRoutes);
app.use("/api", ratingRoutes);

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000 🚀");
});