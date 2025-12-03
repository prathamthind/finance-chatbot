# Indian Stocks & Crypto Pricing - Important Information

## Issue with Indian Stocks

**Problem:** Indian stock prices (NSE symbols like `RELIANCE.NS`, `TCS.NS`) are not updating on Finnhub's free tier.

### Why This Happens

1. **Finnhub Free Tier Limitations:**

   - Free tier primarily supports US stocks
   - Limited support for international exchanges including NSE (National Stock Exchange of India) and BSE (Bombay Stock Exchange)
   - Indian stock data requires premium subscription

2. **Alternative Solutions:**

### Option 1: Use Alternative Indian Stock Symbols

Some Indian stocks are available as ADRs (American Depositary Receipts) on US exchanges:

- **INFY** - Infosys (NASDAQ)
- **WIT** - Wipro (NYSE)
- **HDB** - HDFC Bank (NYSE)

### Option 2: Use Different API for Indian Stocks

Consider using these free/freemium APIs for Indian stocks:

- **Alpha Vantage** - 5 API requests per minute (free tier)
- **Yahoo Finance API** (unofficial) - via libraries like `yahoo-finance2`
- **NSE India Official Website** - Web scraping (check terms of service)
- **Polygon.io** - Limited free tier

### Option 3: Upgrade Finnhub Plan

- Upgrade to Finnhub's paid plan for international stock support
- Cost: Starting at $59.99/month for global data

## Current Crypto Implementation

**Updated symbols** to use Binance format which Finnhub supports:

- `BINANCE:BTCUSDT` - Bitcoin
- `BINANCE:ETHUSDT` - Ethereum
- `BINANCE:BNBUSDT` - Binance Coin
- `BINANCE:ADAUSDT` - Cardano
- `BINANCE:SOLUSDT` - Solana
- `BINANCE:XRPUSDT` - Ripple

These should work with Finnhub's free tier.

## Recommended Implementation

### For Production App:

1. **Mix of APIs:**

   - Use Finnhub for US stocks
   - Use Alpha Vantage or Yahoo Finance for Indian stocks
   - Use CoinGecko API for crypto (free, no API key required)

2. **Code Example for Multi-API Support:**

```javascript
// backend/routes/stock.js
router.get("/quote/:symbol", authenticateToken, async (req, res) => {
	const { symbol } = req.params

	// Determine which API to use based on symbol
	if (symbol.includes(".NS") || symbol.includes(".BO")) {
		// Indian stock - use Alpha Vantage or Yahoo Finance
		return await fetchIndianStock(symbol, res)
	} else if (symbol.startsWith("BINANCE:")) {
		// Crypto - use Finnhub or CoinGecko
		return await fetchCrypto(symbol, res)
	} else {
		// US stock - use Finnhub
		return await fetchUSStock(symbol, res)
	}
})
```

## Testing the Current Implementation

1. **US Stocks** - Should work fine:

   - AAPL, GOOGL, MSFT, TSLA, etc.

2. **Crypto** - Should work with new BINANCE format:

   - BINANCE:BTCUSDT, BINANCE:ETHUSDT, etc.

3. **Indian Stocks** - Will show "Data unavailable" message:
   - This is expected behavior with Finnhub free tier
   - Consider implementing alternative APIs

## Next Steps

1. Test the app to confirm US stocks and crypto are working
2. If you need Indian stocks, choose one of the options above
3. Update the stockData.ts to use supported symbols
4. Consider implementing a hybrid API approach for production
