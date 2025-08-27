const mongoose = require("mongoose");

const UniversitySchema = new mongoose.Schema({
  name: String,
  location: String,
  stream: String,
  affordabilityIndex: Number
});

module.exports = mongoose.model("University", UniversitySchema);
