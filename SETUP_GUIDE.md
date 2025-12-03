# FinanceBot Setup Guide

## 📝 Quick Start Instructions

### 1. Get Your Finnhub API Key (Required)

1. Go to **https://finnhub.io/**
2. Click "Get free API key" or "Sign Up"
3. Create a free account (no credit card required)
4. After signing in, you'll see your API key on the dashboard
5. Copy the API key

### 2. Configure Backend Environment

1. Open `backend/.env` file
2. Replace `your_finnhub_api_key_here` with your actual Finnhub API key:
   ```
   FINNHUB_API_KEY=your_actual_api_key_here
   ```

### 3. Setup MongoDB

**Option A: Local MongoDB**

- Install MongoDB Community Edition from https://www.mongodb.com/try/download/community
- Start MongoDB service
- The default connection string is already configured in `.env`

**Option B: MongoDB Atlas (Cloud - Recommended)**

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster (free tier available)
4. Get your connection string
5. Update `MONGODB_URI` in `backend/.env`:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   ```

### 4. Install Dependencies

**Frontend:**

```bash
npm install
```

**Backend:**

```bash
cd backend
npm install
```

### 5. Run the Application

**Option A: Run Both Servers Together**

- Use VS Code Task: Press `Ctrl+Shift+P` → "Tasks: Run Task" → "Start All"

**Option B: Run Separately**

Terminal 1 - Backend:

```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:

```bash
npm run dev
```

### 6. Access the Application

- Frontend: **http://localhost:5173**
- Backend API: **http://localhost:5000**

### 7. Create Your Account

1. Open http://localhost:5173 in your browser
2. Click "Sign up now"
3. Fill in your details
4. Choose your preferred language
5. Start chatting!

## 🎯 Testing the App

### Test User Flow:

1. Sign up with a new account
2. Login with your credentials
3. Search for stock symbols:
   - US: AAPL, GOOGL, MSFT, TSLA
   - India: RELIANCE.NS, TCS.NS, INFY.NS
4. Chat with the bot about stocks
5. Try voice input (click microphone icon)
6. Switch between different languages

## 🔧 Troubleshooting

### Backend won't start

- ✅ Check if MongoDB is running
- ✅ Verify `.env` file exists in backend folder
- ✅ Make sure port 5000 is not in use

### Frontend won't start

- ✅ Run `npm install` in root directory
- ✅ Make sure port 5173 is not in use
- ✅ Clear browser cache

### Stock data not loading

- ✅ Verify Finnhub API key in backend/.env
- ✅ Check if backend is running
- ✅ Check browser console for errors

### Voice input not working

- ✅ Use Chrome or Edge browser (best compatibility)
- ✅ Allow microphone permissions
- ✅ Check if HTTPS or localhost

## 📚 API Documentation

### Authentication Endpoints

```
POST /api/auth/register
POST /api/auth/login
```

### Stock Endpoints

```
GET /api/stocks/quote/:symbol
GET /api/stocks/profile/:symbol
GET /api/stocks/search/:query
GET /api/stocks/news
```

### Chat Endpoints

```
POST /api/chat/message
GET /api/chat/history
DELETE /api/chat/history
```

## 🎨 Customization

### Change Color Scheme

Edit `tailwind.config.js` to modify the color palette

### Add More Languages

1. Update language options in `Signup.tsx` and `Dashboard.tsx`
2. Add language responses in `backend/routes/chat.js`

### Modify Stock Data

All stock-related logic is in `backend/routes/stock.js`

## 🚀 Production Deployment

### Frontend (Vercel/Netlify)

```bash
npm run build
```

Deploy the `dist` folder

### Backend (Heroku/Railway)

1. Set environment variables on hosting platform
2. Deploy backend folder
3. Update frontend API URL in axios calls

## 💡 Tips

- Keep your API keys secure (never commit .env files)
- Use MongoDB Atlas for easier cloud deployment
- Test with different stock symbols
- Try all supported languages
- Use voice features for better UX

## 📞 Need Help?

- Check MongoDB connection first
- Verify all npm packages are installed
- Ensure both servers are running
- Check browser console for errors
- Make sure firewall isn't blocking ports

---

**Enjoy building with FinanceBot! 💰📈**
