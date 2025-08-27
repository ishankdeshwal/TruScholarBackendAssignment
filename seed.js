const mongoose = require("mongoose");
const University = require("./models/University");
const Testimonial = require("./models/Testimonial");
const Article = require("./models/Article");
require("dotenv").config();

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("✅ MongoDB connected for seeding");

    // Clear old data
    await University.deleteMany({});
    await Testimonial.deleteMany({});
    await Article.deleteMany({});

    // Insert Universities
    await University.insertMany([
      { name: "Delhi University", location: "Delhi", stream: "Arts", affordabilityIndex: 1 },
      { name: "IIT Delhi", location: "Delhi", stream: "Engineering", affordabilityIndex: 3 },
      { name: "ABES Engineering College", location: "Ghaziabad", stream: "Engineering", affordabilityIndex: 2 }
    ]);

    // Insert Testimonials
    await Testimonial.insertMany([
      { studentName: "Ravi Kumar", message: "Great campus and faculty!", university: "Delhi University" },
      { studentName: "Priya Sharma", message: "Best place for engineering!", university: "IIT Delhi" }
    ]);

    // Insert Articles
    await Article.insertMany([
      { title: "Top Engineering Colleges in 2025", content: "Here are the top colleges to apply for..." },
      { title: "Tips for Cracking Entrance Exams", content: "Follow these strategies to prepare better..." }
    ]);

    console.log("🎉 Sample data inserted successfully!");
    mongoose.connection.close();
  })
  .catch(err => console.error(err));
