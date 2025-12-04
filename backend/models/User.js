const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/^\S+@\S+\.\S+$/, "Please enter a valid email address"],
  },
  password: {
    type: String,
    required: true,
    minlength: [6, "Password must be at least 6 characters long"],
    match: [/(?=.*\d)(?=.*[!@#$%^&*])/, "Password must contain a number and a special character"],
  },
});

module.exports = mongoose.model("User", userSchema);
