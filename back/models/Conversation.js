const mongoose = require("mongoose");

const MessageSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ["user", "assistant", "system", "tool"],
    required: true,
  },
  text: String,
  meta: Object,
  createdAt: { type: Date, default: Date.now },
});

const ConversationSchema = new mongoose.Schema({
  userId: String,
  sessionId: String,
  messages: [MessageSchema],
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Conversation", ConversationSchema);
