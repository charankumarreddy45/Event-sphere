const router = require("express").Router();
const Event = require("../models/Event");
const Booking = require("../models/Booking");
const auth = require("../middleware/auth");

router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.category && req.query.category !== "All") filter.category = req.query.category;
    if (req.query.search) filter.$or = [
      { title: { $regex: req.query.search, $options: "i" } },
      { venue: { $regex: req.query.search, $options: "i" } }
    ];
    res.json(await Event.find(filter).populate("organizer", "name").sort({ date: 1 }));
  } catch { res.status(500).json({ message: "Could not load events." }); }
});
router.get("/mine", auth, async (req, res) => {
  res.json(await Event.find({ organizer: req.user.id }).sort({ createdAt: -1 }));
});
router.post("/", auth, async (req, res) => {
  try {
    const { title, description, category, venue, date, price, capacity, image } = req.body;
    if (!title || !description || !venue || !date) return res.status(400).json({ message: "Please complete all required fields." });
    const event = await Event.create({ title, description, category, venue, date, price, capacity, image, organizer: req.user.id });
    res.status(201).json(event);
  } catch { res.status(400).json({ message: "Could not create event. Check your details." }); }
});
router.put("/:id", auth, async (req, res) => {
  const event = await Event.findOneAndUpdate({ _id: req.params.id, organizer: req.user.id }, req.body, { new: true, runValidators: true });
  if (!event) return res.status(404).json({ message: "Event not found or you do not own it." });
  res.json(event);
});
router.delete("/:id", auth, async (req, res) => {
  const event = await Event.findOneAndDelete({ _id: req.params.id, organizer: req.user.id });
  if (!event) return res.status(404).json({ message: "Event not found or you do not own it." });
  await Booking.deleteMany({ event: event._id });
  res.json({ message: "Event deleted." });
});
module.exports = router;
