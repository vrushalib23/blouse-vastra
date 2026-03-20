 const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(cors());

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/blouseDB")
  .then(() => console.log("MongoDB Connected ✅"))
  .catch(err => console.log(err));

const Order = require("./models/Order");
const Design = require("./models/Design");

// ================= DESIGN =================

// Add Design
app.post("/add-design", async (req, res) => {
  const design = new Design(req.body);
  await design.save();
  res.send("Design Added ✅");
});

app.delete("/design/:id", async (req, res) => {
  try {
    await Design.findByIdAndDelete(req.params.id);
    res.send("Deleted ✅");
  } catch (err) {
    res.status(500).send(err);
  }
});

app.put("/design/:id", async (req, res) => {
  try {
    await Design.findByIdAndUpdate(req.params.id, req.body);
    res.send("Updated ✅");
  } catch (err) {
    res.status(500).send(err);
  }
});

// Get Designs
app.get("/designs", async (req, res) => {
  const data = await Design.find();
  res.json(data);
});

// ================= ORDER =================

// Add Order
app.post("/order", async (req, res) => {
  const order = new Order(req.body);
  await order.save();
  res.send("Order Saved ✅");
});

// Get Orders
app.get("/orders", async (req, res) => {
  const orders = await Order.find();
  res.json(orders);
});

// Update Status
app.put("/order/:id", async (req, res) => {
  await Order.findByIdAndUpdate(req.params.id, req.body);
  res.send("Updated ✅");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});