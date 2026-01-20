const router = require("express").Router();
const Resource = require("../models/Resource");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.post("/", auth, role("ADMIN"), async (req, res) => {
  const resource = await Resource.create(req.body);
  res.json(resource);
});

router.get("/", auth, async (req, res) => {
  res.json(await Resource.find());
});

module.exports = router;
