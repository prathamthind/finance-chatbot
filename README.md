# 💰 FinanceBot - AI-Powered Finance Chatbot

A modern, professional finance chatbot application with multi-language support, real-time stock data, and voice interaction capabilities.

## ✨ Features

- 🔐 **Authentication System**: Secure login and signup with JWT
- 💬 **Intelligent Chat**: AI-powered financial assistant
- 📊 **Real-time Stock Data**: Live stock quotes and market information via Finnhub API
- 🎤 **Speech-to-Text**: Voice input support
- 🔊 **Text-to-Speech**: Audio responses
- 🌍 **Multi-language Support**: English, Hindi, Tamil, Telugu, Bengali, and Marathi
- 📈 **Stock Charts**: Visual stock performance tracking
- 🎨 **Modern UI/UX**: Beautiful, responsive design with Tailwind CSS

## 🛠️ Tech Stack

### Frontend

- React 18 with TypeScript
- Vite (Build tool)
- Tailwind CSS (Styling)
- React Router (Navigation)
- Axios (API calls)
- Lucide React (Icons)
- Recharts (Charts)

### Backend

- Node.js
- Express.js
- MongoDB (Database)
- JWT (Authentication)
- Bcrypt (Password hashing)
- Finnhub API (Stock data)

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Finnhub API Key (free at https://finnhub.io/)

## 🚀 Installation

### 1. Install Frontend Dependencies

```bash
npm install
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the `backend` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/finance-chatbot
JWT_SECRET=your_super_secret_jwt_key_change_this
FINNHUB_API_KEY=your_finnhub_api_key_here
```

**Get your free Finnhub API key:**

1. Visit https://finnhub.io/
2. Sign up for a free account
3. Get your API key from the dashboard
4. Add it to your `.env` file

## 🎮 Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:5000`

### Start Frontend Development Server

```bash
npm run dev
```

Frontend will run on `http://localhost:5173`

## 📱 Usage

1. **Sign Up**: Create a new account with your email and choose your preferred language
2. **Login**: Sign in with your credentials
3. **Dashboard**:
   - Search for stocks using symbols (e.g., AAPL, GOOGL, RELIANCE.NS)
   - View real-time stock quotes and market data
   - Chat with the AI assistant about financial topics
   - Use voice input by clicking the microphone icon
   - Switch languages from the top navigation

## 🌐 Supported Languages

- 🇬🇧 English
- 🇮🇳 हिंदी (Hindi)
- 🇮🇳 தமிழ் (Tamil)
- 🇮🇳 తెలుగு (Telugu)
- 🇮🇳 বাংলা (Bengali)
- 🇮🇳 मराठी (Marathi)

## 📊 Popular Stock Symbols

### US Stocks

- AAPL (Apple), GOOGL (Google), MSFT (Microsoft), TSLA (Tesla), AMZN (Amazon)

### Indian Stocks

- RELIANCE.NS (Reliance Industries), TCS.NS (TCS), INFY.NS (Infosys)

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- Protected API routes
- Secure environment variable management

---

**Happy Trading! 📈💰**

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
	globalIgnores(["dist"]),
	{
		files: ["**/*.{ts,tsx}"],
		extends: [
			// Other configs...

			// Remove tseslint.configs.recommended and replace with this
			tseslint.configs.recommendedTypeChecked,
			// Alternatively, use this for stricter rules
			tseslint.configs.strictTypeChecked,
			// Optionally, add this for stylistic rules
			tseslint.configs.stylisticTypeChecked,

			// Other configs...
		],
		languageOptions: {
			parserOptions: {
				project: ["./tsconfig.node.json", "./tsconfig.app.json"],
				tsconfigRootDir: import.meta.dirname,
			},
			// other options...
		},
	},
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x"
import reactDom from "eslint-plugin-react-dom"

export default defineConfig([
	globalIgnores(["dist"]),
	{
		files: ["**/*.{ts,tsx}"],
		extends: [
			// Other configs...
			// Enable lint rules for React
			reactX.configs["recommended-typescript"],
			// Enable lint rules for React DOM
			reactDom.configs.recommended,
		],
		languageOptions: {
			parserOptions: {
				project: ["./tsconfig.node.json", "./tsconfig.app.json"],
				tsconfigRootDir: import.meta.dirname,
			},
			// other options...
		},
	},
])
```
