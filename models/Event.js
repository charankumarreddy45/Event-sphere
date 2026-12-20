const mongoose = require("mongoose");
const eventSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  category: { type: String, default: "Other" },
  venue: { type: String, required: true },
  date: { type: Date, required: true },
  price: { type: Number, min: 0, default: 0 },
  capacity: { type: Number, min: 1, default: 100 },
  image: { type: String, default: "" },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });
module.exports = mongoose.model("Event", eventSchema);
