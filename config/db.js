import mongoose from "mongoose";

/**
 * Connects to MongoDB using Mongoose.
 * Handles retries and logs connection events clearly.
 */
export const connectDB = async () => {
  try {
    if (!process.env.MONGO_URI) {
      console.error("❌ Missing MONGO_URI in environment variables.");
      process.exit(1);
    }

    // Recommended options for modern MongoDB drivers (Mongoose 8+)
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // fail fast if cluster unreachable
      family: 4                      // force IPv4, fixes some DNS issues
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);

    // Optional automatic retry every 5 seconds
    setTimeout(connectDB, 5000);
  }

  // Log connection loss / reconnected events
  mongoose.connection.on("disconnected", () => {
    console.warn("⚠️ MongoDB disconnected. Attempting reconnection...");
  });

  mongoose.connection.on("reconnected", () => {
    console.log("🔄 MongoDB reconnected successfully.");
  });
};
