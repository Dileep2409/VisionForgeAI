import cors from "cors";
import dotenv from "dotenv";
import express from "express";

import connectDB from "./mongodb/connect.js";
import dalleRoutes from "./routes/dalleRoutes.js";
import postRoutes from "./routes/postRoutes.js";

// ✅ Load environment variables first
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb" }));

// ✅ Routes
app.use("/api/v1/post", postRoutes);
app.use("/api/v1/dalle", dalleRoutes);

// ✅ Default route
app.get("/", async (req, res) => {
  res.status(200).json({
    message: "Hello from DALL·E Backend!",
  });
});

// ✅ Start Server function
const startServer = async () => {
  try {
    // 👇 Correct environment variable name (was wrong earlier)
    await connectDB(process.env.MONGO_URI);

    // 👇 Port will come from .env (default 5000)
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () =>
      console.log(`✅ Server started on http://localhost:${PORT}`)
    );
  } catch (error) {
    console.log("❌ Server Error:", error);
  }
};

startServer();
