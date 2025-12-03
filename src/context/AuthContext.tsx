import React, { useState, useEffect } from "react"
import type { ReactNode } from "react"
import type { User } from "../types/auth"
import { AuthContext } from "./AuthContextDefinition"

interface AuthProviderProps {
	children: ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
	const [user, setUser] = useState<User | null>(null)
	const [token, setToken] = useState<string | null>(null)

	useEffect(() => {
		// Clear any existing localStorage to start fresh
		localStorage.removeItem("token")
		localStorage.removeItem("user")

		// Set up demo authentication immediately
		const demoUser = {
			id: "demo-user",
			name: "Demo User",
			email: "demo@financebot.com",
			preferredLanguage: "en",
		}

		// Create a simple valid token for demo
		const demoToken = "demo-token-" + Date.now()

		setUser(demoUser)
		setToken(demoToken)
		localStorage.setItem("user", JSON.stringify(demoUser))
		localStorage.setItem("token", demoToken)

		console.log("Demo authentication set up:", {
			user: demoUser,
			token: demoToken,
		})
	}, [])

	const login = (newToken: string, userData: User) => {
		setUser(userData)
		setToken(newToken)
		localStorage.setItem("user", JSON.stringify(userData))
		localStorage.setItem("token", newToken)
	}

	const logout = () => {
		setUser(null)
		setToken(null)
		localStorage.removeItem("user")
		localStorage.removeItem("token")
		// Clear all chat histories
		const keys = Object.keys(localStorage)
		keys.forEach((key) => {
			if (key.startsWith("chat_")) {
				localStorage.removeItem(key)
			}
		})
	}

	const isAuthenticated = !!token

	return (
		<AuthContext.Provider
			value={{ user, token, login, logout, isAuthenticated }}
		>
			{children}
		</AuthContext.Provider>
	)
}
