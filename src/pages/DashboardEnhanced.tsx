import React, { useState, useEffect, useRef } from "react"
import { useAuth } from "../hooks/useAuth"
import { useTheme } from "../hooks/useTheme"
import {
	LogOut,
	Send,
	Mic,
	MicOff,
	Search,
	Globe,
	BarChart3,
	Newspaper,
	DollarSign,
	Moon,
	Sun,
	Trash2,
	Activity,
	Volume2,
	VolumeX,
} from "lucide-react"
import axios from "axios"
import StockCard from "../components/StockCard"
import ChatMessage from "../components/ChatMessage"
import { STOCK_CATEGORIES } from "../utils/stockData"

interface Message {
	role: "user" | "assistant"
	content: string
	timestamp: Date
}

interface StoredMessage {
	role: "user" | "assistant"
	content: string
	timestamp: string
}

interface StockQuote {
	c: number
	h: number
	l: number
	o: number
	pc: number
	t: number
}

const DashboardEnhanced: React.FC = () => {
	const { user, logout } = useAuth()
	const { isDarkMode, toggleTheme } = useTheme()
	const [messages, setMessages] = useState<Message[]>([])
	const [inputMessage, setInputMessage] = useState("")
	const [isListening, setIsListening] = useState(false)
	const [isSpeechEnabled, setIsSpeechEnabled] = useState(true)
	const [selectedLanguage, setSelectedLanguage] = useState(
		user?.preferredLanguage || "en"
	)
	const [stockSymbol, setStockSymbol] = useState("AAPL")
	const [stockData, setStockData] = useState<StockQuote | null>(null)
	const [loading, setLoading] = useState(false)
	const [selectedCategory, setSelectedCategory] = useState("POPULAR")
	const messagesEndRef = useRef<HTMLDivElement>(null)

	const languages = [
		{ code: "en", name: "English", flag: "🇬🇧" },
		{ code: "hi", name: "हिंदी", flag: "🇮🇳" },
		{ code: "ta", name: "தமிழ்", flag: "🇮🇳" },
		{ code: "te", name: "తెలుగు", flag: "🇮🇳" },
		{ code: "bn", name: "বাংলা", flag: "🇮🇳" },
		{ code: "mr", name: "मराठी", flag: "🇮🇳" },
	]

	// Load chat history from localStorage
	useEffect(() => {
		const savedMessages = localStorage.getItem(`chat_${user?.id}`)
		if (savedMessages) {
			const parsed: StoredMessage[] = JSON.parse(savedMessages)
			setMessages(
				parsed.map((m: StoredMessage) => ({
					...m,
					timestamp: new Date(m.timestamp),
				}))
			)
		}
	}, [user?.id])

	// Save chat history to localStorage
	useEffect(() => {
		if (messages.length > 0) {
			localStorage.setItem(`chat_${user?.id}`, JSON.stringify(messages))
		}
	}, [messages, user?.id])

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
			console.log("Fetching stock data for:", symbol)
			const token = localStorage.getItem("token")
			console.log("Token available:", !!token)

			const response = await axios.get(
				`http://localhost:5000/api/stocks/quote/${symbol}`,
				{
					headers: { Authorization: `Bearer ${token}` },
				}
			)
			console.log("Stock data response:", response.data)
			setStockData(response.data)
		} catch (error) {
			console.error("Error fetching stock data:", error)
			if (axios.isAxiosError(error)) {
				console.error("Response status:", error.response?.status)
				console.error("Response data:", error.response?.data)
			}
		}
	}

	const handleLanguageChange = async (langCode: string) => {
		setSelectedLanguage(langCode)

		// Save language preference to backend
		try {
			const token = localStorage.getItem("token")
			await axios.put(
				"http://localhost:5000/api/auth/language",
				{ preferredLanguage: langCode },
				{ headers: { Authorization: `Bearer ${token}` } }
			)

			// Update local storage
			const storedUser = localStorage.getItem("user")
			if (storedUser) {
				const userData = JSON.parse(storedUser)
				userData.preferredLanguage = langCode
				localStorage.setItem("user", JSON.stringify(userData))
			}
		} catch (error) {
			console.error("Error updating language preference:", error)
		}
	}

	const getLanguageCode = (lang: string): string => {
		const langMap: Record<string, string> = {
			en: "en-US",
			hi: "hi-IN",
			ta: "ta-IN",
			te: "te-IN",
			bn: "bn-IN",
			mr: "mr-IN",
		}
		return langMap[lang] || "en-US"
	}

	const toggleSpeech = () => {
		setIsSpeechEnabled((prev) => !prev)
		// Stop any currently playing speech
		if (window.speechSynthesis.speaking) {
			window.speechSynthesis.cancel()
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

			// Only speak if speech is enabled
			if (isSpeechEnabled && "speechSynthesis" in window) {
				const utterance = new SpeechSynthesisUtterance(response.data.response)
				utterance.lang = getLanguageCode(selectedLanguage)
				window.speechSynthesis.speak(utterance)
			}
		} catch (error) {
			console.error("Error sending message:", error)
		} finally {
			setLoading(false)
		}
	}

	const clearChatHistory = () => {
		if (confirm("Are you sure you want to clear all chat history?")) {
			setMessages([])
			localStorage.removeItem(`chat_${user?.id}`)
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

		recognition.lang = getLanguageCode(selectedLanguage)

		recognition.onstart = () => setIsListening(true)
		recognition.onresult = (event: Event) => {
			const speechEvent = event as SpeechRecognitionEvent
			const transcript = speechEvent.results[0][0].transcript
			setInputMessage(transcript)
			setIsListening(false)
		}
		recognition.onerror = () => setIsListening(false)
		recognition.onend = () => setIsListening(false)

		recognition.start()
	}

	const handleTextToSpeech = (text: string) => {
		if ("speechSynthesis" in window) {
			const utterance = new SpeechSynthesisUtterance(text)
			utterance.lang = getLanguageCode(selectedLanguage)
			window.speechSynthesis.speak(utterance)
		}
	}

	return (
		<div
			className={`min-h-screen bg-linear-to-br from-slate-50 via-emerald-50 to-teal-50 dark:from-slate-900 dark:via-slate-800 dark:to-gray-900 transition-colors duration-300`}
		>
			{/* Header */}
			<header className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-lg shadow-md border-b border-gray-200 dark:border-slate-700 sticky top-0 z-40">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
					<div className="flex justify-between items-center">
						<div className="flex items-center space-x-3">
							<div className="bg-linear-to-r from-emerald-600 via-teal-500 to-cyan-500 p-2 rounded-lg shadow-lg">
								<Activity className="h-8 w-8 text-white" />
							</div>
							<div>
								<h1 className="text-2xl font-bold bg-linear-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
									FinanceBot Pro
								</h1>
								<p className="text-sm text-gray-600 dark:text-gray-400">
									Welcome, {user?.name}!
								</p>
							</div>
						</div>

						<div className="flex items-center space-x-4">
							{/* Theme Toggle with Better Visibility */}
							<button
								onClick={toggleTheme}
								className="p-3 rounded-lg bg-white dark:bg-slate-700 border-2 border-gray-300 dark:border-slate-600 hover:border-emerald-500 dark:hover:border-emerald-400 hover:shadow-lg transition-all duration-200"
								title={
									isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"
								}
							>
								{isDarkMode ? (
									<Sun className="h-6 w-6 text-amber-500" />
								) : (
									<Moon className="h-6 w-6 text-indigo-600" />
								)}
							</button>

							{/* Language Selector with Better Styling */}
							<div className="flex items-center space-x-2 bg-white dark:bg-slate-700 border-2 border-gray-300 dark:border-slate-600 px-4 py-2 rounded-lg shadow-sm hover:border-emerald-500 dark:hover:border-emerald-400 transition-all">
								<Globe className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
								<select
									value={selectedLanguage}
									onChange={(e) => handleLanguageChange(e.target.value)}
									className="px-2 py-1 border-0 bg-transparent text-gray-900 dark:text-gray-100 focus:ring-0 focus:outline-none cursor-pointer font-medium"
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
								className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all shadow-md hover:shadow-lg"
							>
								<LogOut className="h-5 w-5" />
								<span className="font-medium">Logout</span>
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
						<div className="finance-card p-6 backdrop-blur-sm">
							<h2 className="text-xl font-bold mb-4 flex items-center text-gray-900 dark:text-gray-100">
								<Search className="h-5 w-5 mr-2 text-emerald-600 dark:text-emerald-400" />
								Search Stocks
							</h2>
							<input
								type="text"
								placeholder="Enter stock symbol (e.g., AAPL)"
								value={stockSymbol}
								onChange={(e) => setStockSymbol(e.target.value.toUpperCase())}
								className="w-full px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
							/>
						</div>

						{/* Stock Quote */}
						{stockData && <StockCard symbol={stockSymbol} data={stockData} />}

						{/* Stock Categories */}
						<div className="finance-card p-6 backdrop-blur-sm">
							<h2 className="text-xl font-bold mb-4 flex items-center text-gray-900 dark:text-gray-100">
								<BarChart3 className="h-5 w-5 mr-2 text-emerald-600 dark:text-emerald-400" />
								Stock Categories
							</h2>
							<div className="space-y-2 mb-4">
								{Object.keys(STOCK_CATEGORIES).map((category) => (
									<button
										key={category}
										onClick={() => setSelectedCategory(category)}
										className={`w-full text-left px-4 py-2.5 rounded-lg font-semibold transition-all shadow-sm ${
											selectedCategory === category
												? "bg-linear-to-r from-emerald-600 to-teal-500 text-white shadow-md"
												: "bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600"
										}`}
									>
										{category.replace("_", " ")}
									</button>
								))}
							</div>
							<div className="grid grid-cols-2 gap-2 mt-4">
								{STOCK_CATEGORIES[
									selectedCategory as keyof typeof STOCK_CATEGORIES
								].map((stock) => (
									<button
										key={stock.symbol}
										onClick={() => setStockSymbol(stock.symbol)}
										className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
											stockSymbol === stock.symbol
												? "bg-emerald-600 dark:bg-emerald-500 text-white"
												: "bg-gray-100 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-slate-600"
										}`}
										title={stock.name}
									>
										{stock.symbol.replace(".NS", "")}
									</button>
								))}
							</div>
						</div>
					</div>

					{/* Chat Interface */}
					<div className="lg:col-span-2">
						<div className="finance-card flex flex-col h-[calc(100vh-12rem)] backdrop-blur-sm">
							{/* Chat Header */}
							<div className="bg-linear-to-r from-emerald-600 via-teal-500 to-cyan-500 text-white px-6 py-4 rounded-t-xl flex justify-between items-center shadow-lg">
								<div>
									<h2 className="text-xl font-bold flex items-center">
										<DollarSign className="h-6 w-6 mr-2" />
										Financial Assistant
									</h2>
									<p className="text-sm opacity-90">
										Ask me anything about stocks and finance
									</p>
								</div>
								<button
									onClick={clearChatHistory}
									className="p-2 hover:bg-white/20 rounded-lg transition-all duration-200"
									title="Clear chat history"
								>
									<Trash2 className="h-5 w-5" />
								</button>
							</div>

							{/* Messages Container */}
							<div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/50 dark:bg-slate-900/50">
								{messages.length === 0 ? (
									<div className="text-center py-12">
										<div className="bg-emerald-100 dark:bg-emerald-900/30 inline-block p-4 rounded-full mb-4 shadow-lg">
											<Newspaper className="h-12 w-12 text-emerald-600 dark:text-emerald-400" />
										</div>
										<h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
											Start a Conversation
										</h3>
										<p className="text-gray-600 dark:text-gray-400">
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
										<div className="bg-gray-200 dark:bg-slate-700 rounded-lg px-4 py-3">
											<div className="flex space-x-2">
												<div className="w-2 h-2 bg-emerald-600 dark:bg-emerald-400 rounded-full animate-bounce"></div>
												<div
													className="w-2 h-2 bg-emerald-600 dark:bg-emerald-400 rounded-full animate-bounce"
													style={{ animationDelay: "0.1s" }}
												></div>
												<div
													className="w-2 h-2 bg-emerald-600 dark:bg-emerald-400 rounded-full animate-bounce"
													style={{ animationDelay: "0.2s" }}
												></div>
											</div>
										</div>
									</div>
								)}
								<div ref={messagesEndRef} />
							</div>

							{/* Input Area */}
							<div className="bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-slate-700 px-6 py-4 rounded-b-xl">
								<div className="flex items-center space-x-2">
									<button
										onClick={handleVoiceInput}
										className={`p-3 rounded-lg transition-all shadow-sm ${
											isListening
												? "bg-red-500 text-white animate-pulse shadow-lg"
												: "bg-gray-100 dark:bg-slate-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-slate-600"
										}`}
									>
										{isListening ? (
											<MicOff className="h-5 w-5" />
										) : (
											<Mic className="h-5 w-5" />
										)}
									</button>

									<button
										onClick={toggleSpeech}
										className={`p-3 rounded-lg transition-all shadow-sm ${
											isSpeechEnabled
												? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-200 dark:hover:bg-emerald-900/50"
												: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/50"
										}`}
										title={isSpeechEnabled ? "Mute speech" : "Unmute speech"}
									>
										{isSpeechEnabled ? (
											<Volume2 className="h-5 w-5" />
										) : (
											<VolumeX className="h-5 w-5" />
										)}
									</button>

									<input
										type="text"
										value={inputMessage}
										onChange={(e) => setInputMessage(e.target.value)}
										onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
										placeholder="Ask about stocks, market news, or financial data..."
										className="flex-1 px-4 py-3 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
									/>

									<button
										onClick={handleSendMessage}
										disabled={!inputMessage.trim() || loading}
										className="bg-linear-to-r from-emerald-600 via-teal-500 to-cyan-500 text-white p-3 rounded-lg hover:shadow-lg transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-md"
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

export default DashboardEnhanced
