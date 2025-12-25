const mongoose = require("mongoose");

const partySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    name: {
      type: String,
      required: true
    },
    phone: {
      type: String
    },
    type: {
      type: String,
      enum: ["customer", "supplier"],
      required: true
    },
    balance: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Party", partySchema);
