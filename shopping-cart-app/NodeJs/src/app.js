const express = require("express");
const mongoose = require("mongoose");
const cartRouter = require("./routers/cart");
const cors = require("cors");


const app = express();

app.use(express.json());
app.use(cors());
app.use("/", cartRouter);


// 🔌 MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/shopping-cart");

mongoose.connection.on("connected", () => {
  console.log("✅ MongoDB Connected");
});

mongoose.connection.on("error", (err) => {
  console.log("❌ MongoDB Connection Error:", err);
});

// test route
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

app.listen(8001, () => {
  console.log("Server running on port 8001");
});