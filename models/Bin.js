const mongoose = require("mongoose");
const binSchema = new mongoose.Schema({
  binId: {
    type: String,
    required: true,
    unique: true,
  },
  location: {
    type: String,
    required: true,
  },
  latitude: Number,
  longitude: Number,

  fillPercentage: {
    type: Number,
    default: 0,
  },

  status: {
    type: String,
    enum: ["EMPTY", "HALF-FULL", "FULL", "OVERFLOWING"],
    default: "EMPTY",
  },

  aiConfidence: {
    type: Number,
    default: 0,
  },

  predictionTime: {
    type: Date,
    default: Date.now,
  },

  lastUpdated: {
    type: Date,
    default: Date.now,
  },
});
module.exports = mongoose.model("Bin", binSchema);
