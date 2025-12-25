const mongoose = require("mongoose");

const connectDB = async () => {
  console.log("MONGO_URI value =", process.env.MONGO_URI); // 👈 ADD THIS

  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
