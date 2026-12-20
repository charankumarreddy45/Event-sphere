const router = require("express").Router();
const Booking = require("../models/Booking");
const Event = require("../models/Event");
const auth = require("../middleware/auth");

router.get("/mine", auth, async (req, res) => {
  res.json(await Booking.find({ user: req.user.id }).populate("event").sort({ createdAt: -1 }));
});
router.get("/organizer", auth, async (req, res) => {
  const events = await Event.find({ organizer: req.user.id }).select("_id");
  res.json(await Booking.find({ event: { $in: events.map(e => e._id) } }).populate("event").populate("user", "name email").sort({ createdAt: -1 }));
});
router.post("/", auth, async (req, res) => {
  try {
    const event = await Event.findById(req.body.eventId);
    const tickets = Math.max(1, Number(req.body.tickets) || 1);
    if (!event) return res.status(404).json({ message: "Event not found." });
    if (new Date(event.date) < new Date()) return res.status(400).json({ message: "This event has already passed." });
    const existing = await Booking.aggregate([
      { $match: { event: event._id, status: "confirmed" } },
      { $group: { _id: null, total: { $sum: "$tickets" } } }
    ]);
    if ((existing[0]?.total || 0) + tickets > event.capacity) return res.status(400).json({ message: "Not enough tickets available." });
    const booking = await Booking.create({ event: event._id, user: req.user.id, tickets, totalAmount: tickets * event.price, paymentStatus: event.price === 0 ? "paid" : "pending" });
    res.status(201).json(await booking.populate("event"));
  } catch { res.status(400).json({ message: "Could not complete booking." }); }
});
router.patch("/:id/cancel", auth, async (req, res) => {
  const booking = await Booking.findOneAndUpdate({ _id: req.params.id, user: req.user.id, status: "confirmed" }, { status: "cancelled", paymentStatus: "refunded" }, { new: true }).populate("event");
  if (!booking) return res.status(404).json({ message: "Booking not found or already cancelled." });
  res.json(booking);
});
router.patch("/:id/payment", auth, async (req, res) => {
  const booking = await Booking.findOne({ _id: req.params.id, user: req.user.id });
  if (!booking) return res.status(404).json({ message: "Booking not found." });
  if (booking.status === "cancelled") return res.status(400).json({ message: "Cancelled booking cannot be paid." });
  booking.paymentStatus = "paid"; await booking.save();
  res.json(booking);
});
module.exports = router;
