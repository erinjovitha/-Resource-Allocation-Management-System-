const router = require("express").Router();
const Allocation = require("../models/Allocation");
const Resource = require("../models/Resource");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.post("/", auth, async (req, res) => {
  const resource = await Resource.findById(req.body.resource);
  if (resource.allocated) {
    return res.status(400).json({ message: "Already allocated" });
  }

  const allocation = await Allocation.create({
    user: req.user.id,
    resource: resource._id
  });

  res.json(allocation);
});

router.put("/:id", auth, role("ADMIN"), async (req, res) => {
  const allocation = await Allocation.findById(req.params.id).populate("resource");
  allocation.status = req.body.status;

  if (req.body.status === "APPROVED") {
    allocation.resource.allocated = true;
    await allocation.resource.save();
  }

  await allocation.save();
  res.json(allocation);
});

module.exports = router;
