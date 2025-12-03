import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"
import authRoutes from "./routes/auth.js"
import chatRoutes from "./routes/chat.js"
import stockRoutes from "./routes/stock.js"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// MongoDB Connection (optional for stock functionality)
mongoose
	.connect(
		process.env.MONGODB_URI || "mongodb://localhost:27017/finance-chatbot"
	)
	.then(() => console.log("✅ MongoDB Connected"))
	.catch((err) => {
		console.error("❌ MongoDB Connection Error:", err.message)
		console.log(
			"⚠️ Continuing without MongoDB - stock functionality will still work"
		)
	})

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/chat", chatRoutes)
app.use("/api/stocks", stockRoutes)

app.get("/", (req, res) => {
	res.json({ message: "Finance Chatbot API Server Running" })
})

app.listen(PORT, () => {
	console.log(`🚀 Server running on port ${PORT}`)
})
