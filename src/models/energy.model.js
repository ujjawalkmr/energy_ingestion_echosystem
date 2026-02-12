const mongoose = require("mongoose");

const energySchema = new mongoose.Schema(
  {
    deviceId: {
      type: String,
      required: true,
      index: true
    },
    timestamp: {
      type: Date,
      required: true,
      index: true
    },
    voltage: Number,
    current: Number,
    power: Number,
    energyConsumed: Number
  },
  { timestamps: true }
);

// Compound Index (important for high scale queries)
energySchema.index({ deviceId: 1, timestamp: -1 });

module.exports = mongoose.model("Energy", energySchema);
