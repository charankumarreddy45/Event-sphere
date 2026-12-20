const router = require("express").Router();
const ContactMessage = require("../models/ContactMessage");
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) return res.status(400).json({ message: "All fields are required." });
    await ContactMessage.create({ name, email, message });
    res.status(201).json({ message: "Your message has been saved. Thank you!" });
  } catch { res.status(500).json({ message: "Could not send your message." }); }
});
module.exports = router;
