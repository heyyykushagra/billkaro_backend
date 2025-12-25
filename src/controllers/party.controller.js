const Party = require("../models/party.model");

// ➕ Add Party
exports.addParty = async (req, res) => {
  try {
    const { name, phone, type } = req.body;

    if (!name || !type) {
      return res.status(400).json({ message: "Name and type required" });
    }

    const party = await Party.create({
      user: req.userId,
      name,
      phone,
      type
    });

    res.status(201).json(party);
  } catch (err) {
    res.status(500).json({ message: "Failed to add party" });
  }
};

// 📋 Get All Parties (user-wise)
exports.getParties = async (req, res) => {
  try {
    const parties = await Party.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(parties);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch parties" });
  }
};
