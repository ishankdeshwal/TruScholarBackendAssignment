const mongoose = require("mongoose");

const TestimonialSchema = new mongoose.Schema({
  studentName: String,
  message: String,
  university: String
});

module.exports = mongoose.model("Testimonial", TestimonialSchema);
