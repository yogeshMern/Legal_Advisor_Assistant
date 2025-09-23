require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

// ✅ Validate Gemini API key
if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY.trim() === "") {
  console.error("❌ No valid Gemini API key found. Exiting.");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// 🤖 Chat controller
exports.chat = async (req, res) => {
  const { message } = req.body;

  if (!message || typeof message !== "string" || message.trim() === "") {
    return res.status(400).json({
      ok: false,
      error: "Message is required and must be a non-empty string.",
    });
  }

  try {
    // Start a chat session with Gemini
    const chatSession = model.startChat({
      generationConfig: { maxOutputTokens: 1024 },
      history: [], // no system prompt needed
    });

    // Send the user message
    const result = await chatSession.sendMessage([{ text: message.trim() }]);
    const assistantReply = result.response.text();

    return res.json({
      ok: true,
      reply: assistantReply.trim(),
      model: "gemini-1.5-flash",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error("⚠️ Gemini API failed:", error.message);
    return res.status(500).json({
      ok: false,
      error: "Service temporarily unavailable. Please try again.",
      details: error.message,
    });
  }
};
