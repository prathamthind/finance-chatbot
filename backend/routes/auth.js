import express from "express"
import jwt from "jsonwebtoken"
import mongoose from "mongoose"
// import User from "../models/User.js" // Temporarily disabled for demo mode

const router = express.Router()

// Demo mode helper function
const isDemoMode = () => {
	return mongoose.connection.readyState !== 1 // Not connected to MongoDB
}

// Register
router.post("/register", async (req, res) => {
	try {
		console.log("Registration request received:", req.body)
		const { name, email, password, preferredLanguage } = req.body

		// Validate input
		if (!name || !email || !password) {
			return res.status(400).json({ message: "All fields are required" })
		}

		// Demo mode - skip database operations
		if (isDemoMode()) {
			console.log("Demo mode: Creating user without database")

			const demoUser = {
				id: `demo-${Date.now()}`,
				name,
				email,
				preferredLanguage: preferredLanguage || "en",
			}

			const token = jwt.sign(
				{ userId: demoUser.id, email: demoUser.email },
				process.env.JWT_SECRET || "your_jwt_secret",
				{ expiresIn: "7d" }
			)

			return res.status(201).json({
				message: "User created successfully (demo mode)",
				token,
				user: demoUser,
			})
		}

		// Regular mode with MongoDB (when connected)
		const User = (await import("../models/User.js")).default

		// Check if user exists
		const existingUser = await User.findOne({ email })
		if (existingUser) {
			return res.status(400).json({ message: "User already exists" })
		}

		// Create new user
		const user = new User({
			name,
			email,
			password,
			preferredLanguage: preferredLanguage || "en",
		})

		await user.save()
		console.log("User saved successfully:", user._id)

		// Generate token
		const token = jwt.sign(
			{ userId: user._id, email: user.email },
			process.env.JWT_SECRET || "your_jwt_secret",
			{ expiresIn: "7d" }
		)

		res.status(201).json({
			message: "User created successfully",
			token,
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				preferredLanguage: user.preferredLanguage,
			},
		})
	} catch (error) {
		console.error("Registration error:", error)
		res.status(500).json({ message: "Server error", error: error.message })
	}
})

// Login
router.post("/login", async (req, res) => {
	try {
		const { email, password } = req.body

		// Demo mode - skip database operations
		if (isDemoMode()) {
			console.log("Demo mode: Login without database")

			const demoUser = {
				id: `demo-${Date.now()}`,
				name: "Demo User",
				email: email || "demo@financebot.com",
				preferredLanguage: "en",
			}

			const token = jwt.sign(
				{ userId: demoUser.id, email: demoUser.email },
				process.env.JWT_SECRET || "your_jwt_secret",
				{ expiresIn: "7d" }
			)

			return res.json({
				message: "Login successful (demo mode)",
				token,
				user: demoUser,
			})
		}

		// Regular mode with MongoDB (when connected)
		const User = (await import("../models/User.js")).default

		// Find user
		const user = await User.findOne({ email })
		if (!user) {
			return res.status(400).json({ message: "Invalid credentials" })
		}

		// Check password
		const isMatch = await user.comparePassword(password)
		if (!isMatch) {
			return res.status(400).json({ message: "Invalid credentials" })
		}

		// Generate token
		const token = jwt.sign(
			{ userId: user._id, email: user.email },
			process.env.JWT_SECRET || "your_jwt_secret",
			{ expiresIn: "7d" }
		)

		res.json({
			message: "Login successful",
			token,
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				preferredLanguage: user.preferredLanguage,
			},
		})
	} catch (error) {
		res.status(500).json({ message: "Server error", error: error.message })
	}
})

// Update language preference
router.put("/language", async (req, res) => {
	try {
		const token = req.headers.authorization?.replace("Bearer ", "")
		if (!token) {
			return res.status(401).json({ message: "No token provided" })
		}

		const { preferredLanguage } = req.body

		if (!preferredLanguage) {
			return res.status(400).json({ message: "Language code is required" })
		}

		// Demo mode - skip database operations
		if (isDemoMode()) {
			console.log("Demo mode: Language update without database")
			return res.json({
				message: "Language preference updated (demo mode)",
				preferredLanguage,
			})
		}

		// Regular mode with MongoDB (when connected)
		const User = (await import("../models/User.js")).default

		const decoded = jwt.verify(
			token,
			process.env.JWT_SECRET || "your_jwt_secret"
		)

		const user = await User.findByIdAndUpdate(
			decoded.userId,
			{ preferredLanguage },
			{ new: true }
		)

		if (!user) {
			return res.status(404).json({ message: "User not found" })
		}

		res.json({
			message: "Language updated successfully",
			user: {
				id: user._id,
				name: user.name,
				email: user.email,
				preferredLanguage: user.preferredLanguage,
			},
		})
	} catch (error) {
		res.status(500).json({ message: "Server error", error: error.message })
	}
})

export default router
