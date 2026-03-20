 const mongoose = require("mongoose");

const designSchema = new mongoose.Schema({
  name: String,
  image: String,
  price: Number,
  category: String,
 
});

module.exports = mongoose.model("Design", designSchema);