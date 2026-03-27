const mongoose = require("mongoose");
const User = require("../models/User.model");

const MONGO_URI = "mongodb://127.0.0.1:27017/smart_employee_system";

const seedHR = async () => {
  await mongoose.connect(MONGO_URI);

  await User.deleteMany({ role: "HR" });

  const hr = await User.create({
    name: "HR Admin",
    email: "hr@company.com",
    password: "admin123", 
    role: "HR",
    department: "Finance"
  });

  console.log("HR created:");
  console.log("Email:", hr.email);
  console.log("Password: admin123");

  process.exit();
};

seedHR();
