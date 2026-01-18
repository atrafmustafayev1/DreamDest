const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
  destination: { type: String, required: true },
  description: { type: String, required: true },
  travelCost: { type: Number, required: true },
  image: { type: String }, // URL of the image
}, { timestamps: true });

module.exports = mongoose.model("Blog", blogSchema);
