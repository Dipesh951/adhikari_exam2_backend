const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// GET all
router.get("/", async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

// GET one
router.get("/:name", async (req, res) => {
  const formattedName = req.params.name.replace("%20", " ");
  const contact = await Contact.findOne({ name: formattedName });
  res.json(contact);
});

// POST
router.post("/", async (req, res) => {
  const newContact = await Contact.create(req.body);
  res.json(newContact);
});

// PUT
router.put("/:name", async (req, res) => {
  const formattedName = req.params.name.replace("%20", " ");
  const updated = await Contact.findOneAndUpdate(
    { name: formattedName },
    req.body,
    { new: true }
  );
  res.json(updated);
});

// DELETE contact
router.delete("/:name", async (req, res) => {
  const formattedName = req.params.name.replace("%20", " ");
  await Contact.findOneAndDelete({ name: formattedName });
  res.json({ message: "Deleted" });
});

module.exports = router;
