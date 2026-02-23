const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
    maxlength: 280
  },
  reactions: {
    heart: { type: Number, default: 0 },
    shock: { type: Number, default: 0 },
    sad: { type: Number, default: 0 }
  },
  isHidden: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model("Post", postSchema);