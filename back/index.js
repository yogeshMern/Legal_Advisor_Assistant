const express = require("express");
const dotenv = require("dotenv");
const chatRoutes = require("./routes/chatRoute.js");
const { connectDB } = require("./database/mongo.js");
const cors = require("cors");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// routes...
app.use("/api/v1", chatRoutes);

// starting server...
(async () => {
  try {
    await connectDB();
    console.log("✅ Connected to MongoDB");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server started on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
})();
