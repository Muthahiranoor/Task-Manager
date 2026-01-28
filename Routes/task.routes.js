const router = require("express").Router();
const auth = require("../Middleware/auth");
const Task = require("../Models/Task");

router.get("/", auth, async (req, res) => {
  res.json([]);
});

module.exports = router;
