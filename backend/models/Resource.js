const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({
  name: String,
  allocated: { type: Boolean, default: false }
});

module.exports = mongoose.model("Resource", resourceSchema);
