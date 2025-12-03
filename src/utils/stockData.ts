// Stock categories for better organization
export const STOCK_CATEGORIES = {
	US_TECH: [
		{ symbol: "AAPL", name: "Apple Inc." },
		{ symbol: "GOOGL", name: "Alphabet Inc." },
		{ symbol: "MSFT", name: "Microsoft" },
		{ symbol: "TSLA", name: "Tesla" },
		{ symbol: "AMZN", name: "Amazon" },
		{ symbol: "META", name: "Meta Platforms" },
		{ symbol: "NVDA", name: "NVIDIA" },
		{ symbol: "NFLX", name: "Netflix" },
	],
	US_FINANCE: [
		{ symbol: "JPM", name: "JPMorgan Chase" },
		{ symbol: "BAC", name: "Bank of America" },
		{ symbol: "WFC", name: "Wells Fargo" },
		{ symbol: "GS", name: "Goldman Sachs" },
		{ symbol: "MS", name: "Morgan Stanley" },
		{ symbol: "V", name: "Visa" },
	],
	INDIAN_STOCKS: [
		// Using Indian ADRs traded on US exchanges (these work with Finnhub free tier)
		{ symbol: "INFY", name: "Infosys Ltd (ADR)" },
		{ symbol: "WIT", name: "Wipro Ltd (ADR)" },
		{ symbol: "HDB", name: "HDFC Bank Ltd (ADR)" },
		{ symbol: "IBN", name: "ICICI Bank Ltd (ADR)" },
		{ symbol: "SIFY", name: "Sify Technologies (NASDAQ)" },
		// Note: NSE symbols below may not work on Finnhub free tier
		// { symbol: "RELIANCE.NS", name: "Reliance Industries" },
		// { symbol: "TCS.NS", name: "Tata Consultancy Services" },
		// For full NSE support, consider using Alpha Vantage or Yahoo Finance API
	],
	CRYPTO: [
		// Crypto symbols for Finnhub - Use Binance exchange format
		{ symbol: "BINANCE:BTCUSDT", name: "Bitcoin USD" },
		{ symbol: "BINANCE:ETHUSDT", name: "Ethereum USD" },
		{ symbol: "BINANCE:BNBUSDT", name: "Binance Coin USD" },
		{ symbol: "BINANCE:ADAUSDT", name: "Cardano USD" },
		{ symbol: "BINANCE:SOLUSDT", name: "Solana USD" },
		{ symbol: "BINANCE:XRPUSDT", name: "Ripple USD" },
	],
	POPULAR: [
		{ symbol: "AAPL", name: "Apple" },
		{ symbol: "TSLA", name: "Tesla" },
		{ symbol: "GOOGL", name: "Google" },
		{ symbol: "MSFT", name: "Microsoft" },
		{ symbol: "INFY", name: "Infosys (Indian ADR)" },
		{ symbol: "HDB", name: "HDFC Bank (Indian ADR)" },
	],
}

export const TRENDING_STOCKS = [
	"AAPL",
	"TSLA",
	"NVDA",
	"GOOGL",
	"AMZN",
	"META",
	"MSFT",
	"NFLX",
]
