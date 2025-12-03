import React, { useState, useEffect, useRef } from "react"
import { useAuth } from "../hooks/useAuth"
import {
	TrendingUp,
	LogOut,
	Send,
	Mic,
	MicOff,
	Search,
	Globe,
	BarChart3,
	Newspaper,
	DollarSign,
} from "lucide-react"
import axios from "axios"
import StockCard from "../components/StockCard"
import ChatMessage from "../components/ChatMessage"
import StockChart from "../components/StockChart"

interface Message {
	role: "user" | "assistant"
	content: string
	timestamp: Date
}

interface StockQuote {
	c: number // Current price
	h: number // High
	l: number // Low
	o: number // Open
	pc: number // Previous close
	t: number // Timestamp
}

const Dashboard: React.FC = () => {
	const { user, logout } = useAuth()
	const [messages, setMessages] = useState<Message[]>([])
	const [inputMessage, setInputMessage] = useState("")
	const [isListening, setIsListening] = useState(false)
	const [selectedLanguage, setSelectedLanguage] = useState(
		user?.preferredLanguage || "en"
	)
	const [stockSymbol, setStockSymbol] = useState("AAPL")
	const [stockData, setStockData] = useState<StockQuote | null>(null)
	const [loading, setLoading] = useState(false)
	const messagesEndRef = useRef<HTMLDivElement>(null)

	const languages = [
		{ code: "en", name: "English", flag: "🇬🇧" },
		{ code: "hi", name: "हिंदी", flag: "🇮🇳" },
		{ code: "ta", name: "தமிழ்", flag: "🇮🇳" },
		{ code: "te", name: "తెలుగు", flag: "🇮🇳" },
		{ code: "bn", name: "বাংলা", flag: "🇮🇳" },
		{ code: "mr", name: "मराठी", flag: "🇮🇳" },
	]

	const popularStocks = [
		"AAPL",
		"GOOGL",
		"MSFT",
		"TSLA",
		"AMZN",
		"RELIANCE.NS",
		"TCS.NS",
		"INFY.NS",
	]

	useEffect(() => {
		scrollToBottom()
	}, [messages])

	useEffect(() => {
		fetchStockData(stockSymbol)
	}, [stockSymbol])

	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
	}

	const fetchStockData = async (symbol: string) => {
		try {
			const token = localStorage.getItem("token")
			const response = await axios.get(
				`http://localhost:5000/api/stocks/quote/${symbol}`,
				{
					headers: { Authorization: `Bearer ${token}` },
				}
			)
			setStockData(response.data)
		} catch (error) {
			console.error("Error fetching stock data:", error)
		}
	}

	const handleSendMessage = async () => {
		if (!inputMessage.trim()) return

		const userMessage: Message = {
			role: "user",
			content: inputMessage,
			timestamp: new Date(),
		}

		setMessages((prev) => [...prev, userMessage])
		setInputMessage("")
		setLoading(true)

		try {
			const token = localStorage.getItem("token")
			const response = await axios.post(
				"http://localhost:5000/api/chat/message",
				{
					message: inputMessage,
					language: selectedLanguage,
				},
				{
					headers: { Authorization: `Bearer ${token}` },
				}
			)

			const assistantMessage: Message = {
				role: "assistant",
				content: response.data.response,
				timestamp: new Date(),
			}

			setMessages((prev) => [...prev, assistantMessage])

			// Text-to-Speech
			if ("speechSynthesis" in window) {
				const utterance = new SpeechSynthesisUtterance(response.data.response)
				utterance.lang = selectedLanguage === "hi" ? "hi-IN" : "en-US"
				window.speechSynthesis.speak(utterance)
			}
		} catch (error) {
			console.error("Error sending message:", error)
		} finally {
			setLoading(false)
		}
	}

	const handleVoiceInput = () => {
		if (
			!("webkitSpeechRecognition" in window || "SpeechRecognition" in window)
		) {
			alert("Speech recognition not supported in your browser")
			return
		}

		interface SpeechRecognitionEvent extends Event {
			results: SpeechRecognitionResultList
		}

		interface WindowWithSpeech extends Window {
			webkitSpeechRecognition?: typeof SpeechRecognition
			SpeechRecognition?: typeof SpeechRecognition
		}

		const windowWithSpeech = window as unknown as WindowWithSpeech
		const SpeechRecognitionConstructor =
			windowWithSpeech.webkitSpeechRecognition ||
			windowWithSpeech.SpeechRecognition

		if (!SpeechRecognitionConstructor) return

		const recognition = new SpeechRecognitionConstructor()

		recognition.lang =
			selectedLanguage === "hi"
				? "hi-IN"
				: selectedLanguage === "ta"
				? "ta-IN"
				: selectedLanguage === "te"
				? "te-IN"
				: selectedLanguage === "bn"
				? "bn-IN"
				: selectedLanguage === "mr"
				? "mr-IN"
				: "en-US"

		recognition.onstart = () => {
			setIsListening(true)
		}

		recognition.onresult = (event: Event) => {
			const speechEvent = event as SpeechRecognitionEvent
			const transcript = speechEvent.results[0][0].transcript
			setInputMessage(transcript)
			setIsListening(false)
		}

		recognition.onerror = () => {
			setIsListening(false)
		}

		recognition.onend = () => {
			setIsListening(false)
		}

		recognition.start()
	}

	const handleTextToSpeech = (text: string) => {
		if ("speechSynthesis" in window) {
			const utterance = new SpeechSynthesisUtterance(text)
			utterance.lang = selectedLanguage === "hi" ? "hi-IN" : "en-US"
			window.speechSynthesis.speak(utterance)
		}
	}

	return (
		<div className="min-h-screen bg-linear-to-br from-slate-50 to-blue-50">
			{/* Header */}
			<header className="bg-white shadow-md">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
					<div className="flex justify-between items-center">
						<div className="flex items-center space-x-3">
							<div className="bg-linear-to-r from-blue-600 to-cyan-500 p-2 rounded-lg">
								<TrendingUp className="h-8 w-8 text-white" />
							</div>
							<div>
								<h1 className="text-2xl font-bold gradient-text">FinanceBot</h1>
								<p className="text-sm text-gray-600">Welcome, {user?.name}!</p>
							</div>
						</div>

						<div className="flex items-center space-x-4">
							<div className="flex items-center space-x-2">
								<Globe className="h-5 w-5 text-gray-600" />
								<select
									value={selectedLanguage}
									onChange={(e) => setSelectedLanguage(e.target.value)}
									className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
								>
									{languages.map((lang) => (
										<option key={lang.code} value={lang.code}>
											{lang.flag} {lang.name}
										</option>
									))}
								</select>
							</div>

							<button
								onClick={logout}
								className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
							>
								<LogOut className="h-5 w-5" />
								<span>Logout</span>
							</button>
						</div>
					</div>
				</div>
			</header>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
					{/* Stock Sidebar */}
					<div className="lg:col-span-1 space-y-6">
						{/* Stock Search */}
						<div className="bg-white rounded-xl shadow-lg p-6">
							<h2 className="text-xl font-bold mb-4 flex items-center">
								<Search className="h-5 w-5 mr-2 text-blue-600" />
								Search Stocks
							</h2>
							<input
								type="text"
								placeholder="Enter stock symbol (e.g., AAPL)"
								value={stockSymbol}
								onChange={(e) => setStockSymbol(e.target.value.toUpperCase())}
								className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
							/>
						</div>

						{/* Stock Quote */}
						{stockData && <StockCard symbol={stockSymbol} data={stockData} />}

						{/* Popular Stocks */}
						<div className="bg-white rounded-xl shadow-lg p-6">
							<h2 className="text-xl font-bold mb-4 flex items-center">
								<BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
								Popular Stocks
							</h2>
							<div className="grid grid-cols-2 gap-2">
								{popularStocks.map((symbol) => (
									<button
										key={symbol}
										onClick={() => setStockSymbol(symbol)}
										className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
											stockSymbol === symbol
												? "bg-blue-600 text-white"
												: "bg-gray-100 text-gray-700 hover:bg-gray-200"
										}`}
									>
										{symbol}
									</button>
								))}
							</div>
						</div>

						{/* Stock Chart */}
						<StockChart symbol={stockSymbol} />
					</div>

					{/* Chat Interface */}
					<div className="lg:col-span-2">
						<div className="bg-white rounded-xl shadow-lg flex flex-col h-[calc(100vh-12rem)]">
							{/* Chat Header */}
							<div className="bg-linear-to-r from-blue-600 to-cyan-500 text-white px-6 py-4 rounded-t-xl">
								<h2 className="text-xl font-bold flex items-center">
									<DollarSign className="h-6 w-6 mr-2" />
									Financial Assistant
								</h2>
								<p className="text-sm opacity-90">
									Ask me anything about stocks and finance
								</p>
							</div>

							{/* Messages Container */}
							<div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
								{messages.length === 0 ? (
									<div className="text-center py-12">
										<div className="bg-blue-100 inline-block p-4 rounded-full mb-4">
											<Newspaper className="h-12 w-12 text-blue-600" />
										</div>
										<h3 className="text-xl font-semibold text-gray-700 mb-2">
											Start a Conversation
										</h3>
										<p className="text-gray-600">
											Ask me about stock prices, market trends, or financial
											news!
										</p>
									</div>
								) : (
									messages.map((message, index) => (
										<ChatMessage
											key={index}
											message={message}
											onSpeak={handleTextToSpeech}
										/>
									))
								)}
								{loading && (
									<div className="flex justify-start">
										<div className="bg-gray-200 rounded-lg px-4 py-3">
											<div className="flex space-x-2">
												<div className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"></div>
												<div
													className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"
													style={{ animationDelay: "0.1s" }}
												></div>
												<div
													className="w-2 h-2 bg-gray-600 rounded-full animate-bounce"
													style={{ animationDelay: "0.2s" }}
												></div>
											</div>
										</div>
									</div>
								)}
								<div ref={messagesEndRef} />
							</div>

							{/* Input Area */}
							<div className="bg-white border-t border-gray-200 px-6 py-4 rounded-b-xl">
								<div className="flex items-center space-x-2">
									<button
										onClick={handleVoiceInput}
										className={`p-3 rounded-lg transition-all ${
											isListening
												? "bg-red-500 text-white animate-pulse"
												: "bg-gray-100 text-gray-600 hover:bg-gray-200"
										}`}
									>
										{isListening ? (
											<MicOff className="h-5 w-5" />
										) : (
											<Mic className="h-5 w-5" />
										)}
									</button>

									<input
										type="text"
										value={inputMessage}
										onChange={(e) => setInputMessage(e.target.value)}
										onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
										placeholder="Ask about stocks, market news, or financial data..."
										className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
									/>

									<button
										onClick={handleSendMessage}
										disabled={!inputMessage.trim() || loading}
										className="bg-linear-to-r from-blue-600 to-cyan-500 text-white p-3 rounded-lg hover:shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
									>
										<Send className="h-5 w-5" />
									</button>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

export default Dashboard
