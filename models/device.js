const mongoose = require("mongoose");

const deviceSchema = new mongoose.Schema(
  {
    deviceName: { type: String, required: true, unique: true},
    deviceDescription: { type: String, required: true },
    cost: { type: Number, required: true, min: 0, max: 999999 },
    saleOff: {type: Number, required: true, max: 1},
    isFamous: { type: Boolean, default: false },
    model: { type: mongoose.Schema.Types.ObjectId, ref: "Model", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("device", deviceSchema);
