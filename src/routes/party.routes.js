const express = require("express");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
const { addParty, getParties } = require("../controllers/party.controller");

router.post("/", auth, addParty);
router.get("/", auth, getParties);

module.exports = router;
