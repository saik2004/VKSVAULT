const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema(
  {
    owner: { type: String, required: true, default: "Dad", trim: true },
    bankName: { type: String, required: true, trim: true },
    openingBalance: { type: Number, required: true, default: 0, min: 0 },
  },
  { timestamps: true },
);

accountSchema.index({ owner: 1, bankName: 1 }, { unique: true });

module.exports = mongoose.model("Account", accountSchema);
