import express from "express"
import axios from "axios"
import { authenticateToken } from "../middleware/auth.js"

const router = express.Router()

// Test route without authentication for debugging
router.get("/test/:symbol", async (req, res) => {
	try {
		const { symbol } = req.params
		const apiKey = process.env.FINNHUB_API_KEY

		console.log(`[TEST] Fetching quote for symbol: ${symbol}`)
		console.log(`[TEST] API Key available: ${!!apiKey}`)

		const response = await axios.get(
			`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${apiKey}`
		)

		console.log(`[TEST] Quote response for ${symbol}:`, response.data)

		res.json({
			success: true,
			symbol: symbol,
			data: response.data,
			apiKeyPresent: !!apiKey,
		})
	} catch (error) {
		console.error(
			`[TEST] Error fetching stock data for ${symbol}:`,
			error.message
		)
		res.status(500).json({
			success: false,
			message: "Error fetching stock data",
			error: error.message,
		})
	}
})

// Get stock quote
router.get("/quote/:symbol", authenticateToken, async (req, res) => {
	try {
		const { symbol } = req.params
		const apiKey = process.env.FINNHUB_API_KEY

		console.log(`Fetching quote for symbol: ${symbol}`)

		const response = await axios.get(
			`https://finnhub.io/api/v1/quote?symbol=${symbol}&token=${apiKey}`
		)

		console.log(`Quote response for ${symbol}:`, response.data)

		// Check if the response has valid data
		if (response.data.c === 0 && response.data.pc === 0) {
			console.warn(`No data available for symbol: ${symbol}`)
			return res.json({
				c: 0,
				h: 0,
				l: 0,
				o: 0,
				pc: 0,
				t: 0,
				error:
					"No data available for this symbol. It may be unsupported by Finnhub free tier.",
			})
		}

		res.json(response.data)
	} catch (error) {
		console.error(`Error fetching stock data for ${symbol}:`, error.message)
		res.status(500).json({
			message: "Error fetching stock data",
			error: error.message,
			c: 0,
			h: 0,
			l: 0,
			o: 0,
			pc: 0,
			t: 0,
		})
	}
})

// Get company profile
router.get("/profile/:symbol", authenticateToken, async (req, res) => {
	try {
		const { symbol } = req.params
		const apiKey = process.env.FINNHUB_API_KEY

		const response = await axios.get(
			`https://finnhub.io/api/v1/stock/profile2?symbol=${symbol}&token=${apiKey}`
		)

		res.json(response.data)
	} catch (error) {
		res
			.status(500)
			.json({ message: "Error fetching company profile", error: error.message })
	}
})

// Search stocks
router.get("/search/:query", authenticateToken, async (req, res) => {
	try {
		const { query } = req.params
		const apiKey = process.env.FINNHUB_API_KEY

		const response = await axios.get(
			`https://finnhub.io/api/v1/search?q=${query}&token=${apiKey}`
		)

		res.json(response.data)
	} catch (error) {
		res
			.status(500)
			.json({ message: "Error searching stocks", error: error.message })
	}
})

// Get market news
router.get("/news", authenticateToken, async (req, res) => {
	try {
		const apiKey = process.env.FINNHUB_API_KEY

		const response = await axios.get(
			`https://finnhub.io/api/v1/news?category=general&token=${apiKey}`
		)

		res.json(response.data)
	} catch (error) {
		res
			.status(500)
			.json({ message: "Error fetching news", error: error.message })
	}
})

// Get candle data for charts
router.get("/candles/:symbol", authenticateToken, async (req, res) => {
	try {
		const { symbol } = req.params
		const { resolution = "D", from, to } = req.query
		const apiKey = process.env.FINNHUB_API_KEY

		const response = await axios.get(
			`https://finnhub.io/api/v1/stock/candle?symbol=${symbol}&resolution=${resolution}&from=${from}&to=${to}&token=${apiKey}`
		)

		res.json(response.data)
	} catch (error) {
		res
			.status(500)
			.json({ message: "Error fetching candle data", error: error.message })
	}
})

export default router
