const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    us: { type: String, required: true},
    pa: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("user", userSchema);
