# Testing Guide - Stock Prices

## How to Test Stock Prices

### 1. Login to the Application

- Open http://localhost:5173 (or the port shown in your terminal)
- Login with your credentials
- You'll be redirected to the dashboard

### 2. Test Different Stock Categories

#### US Tech Stocks (Should Work ✅)

Click on "US Tech" category and try:

- **AAPL** (Apple) - Should show live price
- **GOOGL** (Google) - Should show live price
- **MSFT** (Microsoft) - Should show live price
- **TSLA** (Tesla) - Should show live price
- **NVDA** (NVIDIA) - Should show live price

#### US Finance Stocks (Should Work ✅)

Click on "US Finance" category and try:

- **JPM** (JPMorgan Chase) - Should show live price
- **V** (Visa) - Should show live price
- **GS** (Goldman Sachs) - Should show live price

#### Indian Stocks - ADRs (Should Work ✅)

Click on "Indian Stocks" category and try:

- **INFY** (Infosys ADR) - Should show live price
- **WIT** (Wipro ADR) - Should show live price
- **HDB** (HDFC Bank ADR) - Should show live price
- **IBN** (ICICI Bank ADR) - Should show live price

#### Crypto (May Have Issues ⚠️)

Click on "Crypto" category:

- **BINANCE:BTCUSDT** - May work depending on Finnhub plan
- **BINANCE:ETHUSDT** - May work depending on Finnhub plan

Note: Crypto symbols with BINANCE: prefix require Finnhub's premium plan or may have rate limits.

### 3. Check for Errors

If a stock shows "Data unavailable for this symbol":

1. Check browser console (F12) for error messages
2. Check backend terminal for API error logs
3. Verify your Finnhub API key is valid in `backend/.env`

### 4. Verify Backend Logs

In your backend terminal, you should see logs like:

```
Fetching quote for symbol: AAPL
Quote response for AAPL: { c: 178.23, h: 179.45, l: 177.12, o: 178.00, pc: 177.89, t: 1699545600 }
```

If you see warnings like:

```
No data available for symbol: RELIANCE.NS
```

This means the symbol is not supported by your current Finnhub plan.

### 5. Test Dark Mode Toggle

1. Click the Sun/Moon icon in the top-right header
2. The entire UI should switch between light and dark mode
3. Check that:
   - Background colors change
   - Text colors remain readable
   - Stock cards update their colors
   - All components switch themes

### Expected Results

| Symbol Type      | Symbol Example    | Expected Result                 |
| ---------------- | ----------------- | ------------------------------- |
| US Stocks        | AAPL, GOOGL, MSFT | ✅ Live prices                  |
| Indian ADRs      | INFY, HDB, WIT    | ✅ Live prices                  |
| NSE Stocks       | RELIANCE.NS       | ❌ Data unavailable (free tier) |
| Crypto (BINANCE) | BINANCE:BTCUSDT   | ⚠️ May work (depends on plan)   |

## Troubleshooting

### Issue: All stocks show "Data unavailable"

**Solutions:**

1. Check Finnhub API key in `backend/.env`
2. Verify you haven't exceeded API rate limits (60 calls/minute on free tier)
3. Check internet connection
4. Restart backend server

### Issue: Only Indian NSE stocks show "Data unavailable"

**Solution:** This is expected behavior. Finnhub free tier doesn't support NSE stocks. Use Indian ADRs instead (INFY, HDB, WIT, IBN).

### Issue: Dark mode not switching

**Solutions:**

1. Clear browser cache and localStorage
2. Check browser console for errors
3. Ensure Tailwind CSS is properly configured
4. Verify the `dark` class is being added/removed from `<html>` element (inspect with DevTools)

### Issue: Crypto prices not showing

**Solutions:**

1. Crypto data may require Finnhub premium plan
2. Try alternative crypto APIs like CoinGecko (free, no API key)
3. Check backend logs for specific error messages

## Next Steps

If you need full Indian stock support (NSE/BSE):

1. Implement Alpha Vantage API for Indian stocks
2. Use Yahoo Finance API (unofficial libraries)
3. Consider hybrid API approach (see INDIAN_STOCKS_NOTE.md)

If you need crypto support:

1. Implement CoinGecko API (free, reliable)
2. Use Binance public API
3. Upgrade Finnhub plan for crypto coverage
