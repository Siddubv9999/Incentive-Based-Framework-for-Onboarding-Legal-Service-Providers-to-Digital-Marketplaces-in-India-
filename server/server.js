import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { MongoMemoryServer } from 'mongodb-memory-server'

// Import routes
import userRoute from './routes/auth.route.js'
import gigRoute from './routes/gig.route.js'
import orderRoute from './routes/order.route.js'
import conversationRoute from './routes/conversation.route.js'
import messageRoute from './routes/messages.route.js'
import reviewRoute from './routes/review.route.js'

const app = express();
dotenv.config();

// Connect to MongoDB (fallback to in-memory if local/atlas not available)
async function connectDatabase() {
  const mongoUri = process.env.MONGO;
  if (!mongoUri) {
    // No env set: start clean, quiet in-memory DB without error noise
    const mem = await MongoMemoryServer.create();
    await mongoose.connect(mem.getUri());
    console.log("✅ Using in-memory MongoDB (DEV)");
    return;
  }

  try {
    await mongoose.connect(mongoUri);
    console.log("MongoDb Connected Successfully!!!")
  } catch (error) {
    console.warn("⚠️ MongoDB connection failed (", (error?.message || error), ") - switching to in-memory DB");
    const mem = await MongoMemoryServer.create();
    await mongoose.connect(mem.getUri());
    console.log("✅ Using in-memory MongoDB (DEV)");
  }
}

await connectDatabase();

// Middleware
// Allow multiple local dev ports (Vite can choose 5173/5174/5175)
app.use(
  cors({
    // Allow any localhost port in dev (e.g., 5173-5179)
    origin: [/^http:\/\/localhost:\d+$/],
    credentials: true,
  })
)
app.use(express.json())
app.use(cookieParser())

// Routes
app.use("/api/auth", userRoute)
app.use("/api/users", userRoute)
app.use("/api/gigs", gigRoute)
app.use("/api/orders", orderRoute)
app.use("/api/conversations", conversationRoute)
app.use("/api/messages", messageRoute)
app.use("/api/reviews", reviewRoute)

// Error handling middleware
app.use((err, req, res, next) => {
  const errorStatus = err.status || 500;
  const errorMessage = err.message || "Something went wrong!";
  
  return res.status(errorStatus).send(errorMessage);
});

app.listen(8080, () => {
    console.log("Server Started on Port 8080")
})