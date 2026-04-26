const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/auth");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/mern-auth")
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

// routes
app.use("/api/auth", authRoutes);

// server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});