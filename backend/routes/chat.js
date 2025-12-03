import express from "express"
import { authenticateToken } from "../middleware/auth.js"
import mongoose from "mongoose"
// import ChatHistory from "../models/ChatHistory.js" // Temporarily disabled for demo mode

const router = express.Router()

// Demo mode helper function
const isDemoMode = () => {
	return mongoose.connection.readyState !== 1 // Not connected to MongoDB
}

// In-memory storage for demo mode
const demoChats = new Map()

// Multi-language responses
const languageResponses = {
	en: {
		greeting: "Hello! I'm your Finance Assistant. How can I help you today?",
		stockInfo:
			"I can provide information about stocks, market news, and financial data.",
	},
	hi: {
		greeting:
			"नमस्ते! मैं आपका वित्त सहायक हूं। आज मैं आपकी कैसे मदद कर सकता हूं?",
		stockInfo:
			"मैं स्टॉक, बाजार समाचार और वित्तीय डेटा के बारे में जानकारी प्रदान कर सकता हूं।",
	},
	ta: {
		greeting:
			"வணக்கம்! நான் உங்கள் நிதி உதவியாளர். இன்று நான் உங்களுக்கு எவ்வாறு உதவ முடியும்?",
		stockInfo:
			"நான் பங்குகள், சந்தை செய்திகள் மற்றும் நிதித் தரவு பற்றிய தகவல்களை வழங்க முடியும்.",
	},
	te: {
		greeting:
			"నమస్కారం! నేను మీ ఫైనాన్స్ అసిస్టెంట్. ఈ రోజు నేను మీకు ఎలా సహాయం చేయగలను?",
		stockInfo:
			"నేను స్టాక్స్, మార్కెట్ న్యూస్ మరియు ఫైనాన్షియల్ డేటా గురించి సమాచారం అందించగలను.",
	},
	bn: {
		greeting:
			"নমস্কার! আমি আপনার ফিন্যান্স সহায়ক। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?",
		stockInfo:
			"আমি স্টক, বাজার সংবাদ এবং আর্থিক তথ্য সম্পর্কে তথ্য প্রদান করতে পারি।",
	},
	mr: {
		greeting:
			"नमस्कार! मी तुमचा फायनान्स असिस्टंट आहे. आज मी तुम्हाला कशी मदत करू शकतो?",
		stockInfo:
			"मी स्टॉक्स, मार्केट न्यूज आणि आर्थिक डेटाबद्दल माहिती देऊ शकतो.",
	},
}

// Chat endpoint
router.post("/message", authenticateToken, async (req, res) => {
	try {
		const { message, language = "en" } = req.body
		const userId = req.user.id || req.user.userId || "demo-user"

		console.log(`Chat message received from ${userId}: ${message}`)

		// Generate AI response
		let response = await generateFinanceResponse(message, language)

		// Save message in demo mode or database
		if (isDemoMode()) {
			// Demo mode - use in-memory storage
			if (!demoChats.has(userId)) {
				demoChats.set(userId, [])
			}

			const userMessages = demoChats.get(userId)
			userMessages.push({
				role: "user",
				content: message,
				language,
				timestamp: new Date(),
			})
			userMessages.push({
				role: "assistant",
				content: response,
				language,
				timestamp: new Date(),
			})

			// Keep only last 50 messages to prevent memory issues
			if (userMessages.length > 50) {
				userMessages.splice(0, userMessages.length - 50)
			}

			console.log(
				`Demo chat stored for ${userId}, total messages: ${userMessages.length}`
			)
		} else {
			// Regular mode with MongoDB
			const ChatHistory = (await import("../models/ChatHistory.js")).default

			let chatHistory = await ChatHistory.findOne({ userId })
			if (!chatHistory) {
				chatHistory = new ChatHistory({ userId, messages: [] })
			}

			chatHistory.messages.push({
				role: "user",
				content: message,
				language,
			})

			chatHistory.messages.push({
				role: "assistant",
				content: response,
				language,
			})

			await chatHistory.save()
		}

		res.json({
			response,
			language,
		})
	} catch (error) {
		console.error("Chat error:", error)
		res
			.status(500)
			.json({ message: "Error processing message", error: error.message })
	}
})

// Get chat history
router.get("/history", authenticateToken, async (req, res) => {
	try {
		const userId = req.user.id || req.user.userId || "demo-user"

		if (isDemoMode()) {
			// Demo mode - return in-memory chat
			const messages = demoChats.get(userId) || []
			console.log(
				`Returning demo chat history for ${userId}: ${messages.length} messages`
			)
			res.json({ messages })
		} else {
			// Regular mode with MongoDB
			const ChatHistory = (await import("../models/ChatHistory.js")).default
			const chatHistory = await ChatHistory.findOne({ userId })

			res.json({
				messages: chatHistory ? chatHistory.messages : [],
			})
		}
	} catch (error) {
		console.error("Chat history error:", error)
		res
			.status(500)
			.json({ message: "Error fetching chat history", error: error.message })
	}
})

// Clear chat history
router.delete("/history", authenticateToken, async (req, res) => {
	try {
		const userId = req.user.id || req.user.userId || "demo-user"

		if (isDemoMode()) {
			// Demo mode - clear in-memory chat
			demoChats.delete(userId)
			console.log(`Demo chat history cleared for ${userId}`)
			res.json({ message: "Chat history cleared (demo mode)" })
		} else {
			// Regular mode with MongoDB
			const ChatHistory = (await import("../models/ChatHistory.js")).default
			await ChatHistory.findOneAndDelete({ userId })
			res.json({ message: "Chat history cleared" })
		}
	} catch (error) {
		console.error("Clear chat error:", error)
		res
			.status(500)
			.json({ message: "Error clearing chat history", error: error.message })
	}
})

// Enhanced response generator for finance chatbot
async function generateFinanceResponse(message, language = "en") {
	const lowerMessage = message.toLowerCase()
	const langResponses = languageResponses[language] || languageResponses.en

	console.log(`Generating response for: "${message}" in language: ${language}`)

	// Stock symbol detection (more comprehensive)
	const stockSymbols = message.match(/\b[A-Z]{2,5}(?:\.[A-Z]{2})?\b/g) || []

	// Greetings
	if (
		lowerMessage.includes("hello") ||
		lowerMessage.includes("hi") ||
		lowerMessage.includes("hey") ||
		lowerMessage.includes("नमस्ते") ||
		lowerMessage.includes("வணக்கம்") ||
		lowerMessage.includes("నమస्कारం") ||
		lowerMessage.includes("নমস्कार") ||
		lowerMessage.includes("नमस्कार")
	) {
		return (
			langResponses.greeting +
			" 📈\n\nI can help you with:\n• Stock prices and analysis\n• Market news and trends\n• Company information\n• Financial planning tips\n\nTry asking about stocks like AAPL, GOOGL, or INFY!"
		)
	}

	// Stock-related queries
	if (
		lowerMessage.includes("stock") ||
		lowerMessage.includes("share") ||
		lowerMessage.includes("equity") ||
		lowerMessage.includes("स्टॉक") ||
		lowerMessage.includes("शेयर")
	) {
		if (stockSymbols.length > 0) {
			return `📊 I found stock symbols: ${stockSymbols.join(
				", "
			)}. You can view detailed quotes for these stocks in the dashboard above. Would you like me to explain what to look for in stock analysis?`
		}
		return (
			langResponses.stockInfo +
			"\n\n💡 Try asking about specific companies like:\n• Apple (AAPL)\n• Google (GOOGL)\n• Microsoft (MSFT)\n• Infosys (INFY)\n• Tesla (TSLA)"
		)
	}

	// Price queries
	if (
		lowerMessage.includes("price") ||
		lowerMessage.includes("cost") ||
		lowerMessage.includes("worth")
	) {
		if (stockSymbols.length > 0) {
			return `💰 To see live prices for ${stockSymbols.join(
				", "
			)}, check the stock categories above! I can see real-time data including current price, daily high/low, and percentage changes.`
		}
		return "💰 I can show you live stock prices! Use the stock categories above or tell me which company you're interested in. For example, try asking about Apple, Google, or any major company."
	}

	// Investment advice
	if (
		lowerMessage.includes("invest") ||
		lowerMessage.includes("buy") ||
		lowerMessage.includes("sell") ||
		lowerMessage.includes("portfolio")
	) {
		return "🎯 Investment Tips:\n\n• **Diversify**: Don't put all money in one stock\n• **Research**: Study company financials and trends\n• **Long-term thinking**: Good companies grow over time\n• **Risk management**: Only invest what you can afford to lose\n\n⚠️ This is educational content, not financial advice. Always consult professionals for investment decisions!"
	}

	// Market trends
	if (
		lowerMessage.includes("market") ||
		lowerMessage.includes("trend") ||
		lowerMessage.includes("economy")
	) {
		return "📈 Market Insights:\n\n• US markets are showing mixed signals\n• Tech stocks remain volatile but innovative\n• Indian markets (via ADRs) offer growth potential\n• Diversification across sectors is key\n\nCheck the live stock prices above to see current market movements! 📊"
	}

	// Specific stock symbol mentioned
	if (stockSymbols.length > 0) {
		return `🔍 I see you mentioned ${stockSymbols.join(
			", "
		)}! \n\nYou can find live data for these stocks in the categories above:\n• Click "US Tech" for AAPL, GOOGL, MSFT, NVDA\n• Click "US Finance" for JPM, BAC, V\n• Click "Indian Stocks" for INFY, HDB, WIT\n\nWould you like me to explain what the stock metrics mean?`
	}

	// Help and features
	if (
		lowerMessage.includes("help") ||
		lowerMessage.includes("what can you do")
	) {
		return "🤖 I'm your Finance Assistant! Here's what I can help with:\n\n📊 **Live Stock Data**\n• Real-time prices and changes\n• Daily high/low values\n• Market performance\n\n💡 **Financial Education**\n• Investment basics\n• Stock analysis tips\n• Market insights\n\n🔍 **Search & Analysis**\n• Company information\n• Stock recommendations\n• Market trends\n\nTry the stock categories above or ask me anything about finance!"
	}

	// Default response with suggestions
	const suggestions = [
		"What's the current price of Apple?",
		"Tell me about investing",
		"Show me Indian stocks",
		"How do I analyze stocks?",
		"What are market trends?",
	]

	const randomSuggestion =
		suggestions[Math.floor(Math.random() * suggestions.length)]

	return `🤔 I understand you're asking about: "${message}"\n\n📈 As your finance assistant, I can help with stock prices, investment tips, and market analysis!\n\n💡 Try asking: "${randomSuggestion}"\n\nOr explore the live stock data in the categories above! 📊`
}

export default router
