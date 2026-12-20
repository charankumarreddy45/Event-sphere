const mongoose = require("mongoose");
const bookingSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  tickets: { type: Number, min: 1, default: 1 },
  totalAmount: { type: Number, default: 0 },
  status: { type: String, enum: ["confirmed", "cancelled"], default: "confirmed" },
  paymentStatus: { type: String, enum: ["paid", "pending", "refunded"], default: "pending" }
}, { timestamps: true });
module.exports = mongoose.model("Booking", bookingSchema);
