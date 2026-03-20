 const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  name: String,
  phone: String,
  message: String,

  designId: String,

  orderDate: {
    type: Date,
    default: Date.now // 🔥 auto today date
  },

  deliveryDate: String, // 👗 customer selected

  status: {
    type: String,
    default: "Pending" // Pending / Completed
  }
});

module.exports = mongoose.model("Order", orderSchema);