import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import { useTheme } from "../hooks/useTheme"
import { TrendingUp, Mail, Lock, Moon, Sun } from "lucide-react"
import axios from "axios"

const Login: React.FC = () => {
	const [email, setEmail] = useState("")
	const [password, setPassword] = useState("")
	const [error, setError] = useState("")
	const [loading, setLoading] = useState(false)
	const { login } = useAuth()
	const { isDarkMode, toggleTheme } = useTheme()
	const navigate = useNavigate()

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setError("")
		setLoading(true)

		try {
			const response = await axios.post(
				"http://localhost:5000/api/auth/login",
				{
					email,
					password,
				}
			)

			login(response.data.token, response.data.user)
			navigate("/dashboard")
		} catch (err: unknown) {
			if (axios.isAxiosError(err)) {
				setError(err.response?.data?.message || "Login failed")
			} else {
				setError("An unexpected error occurred")
			}
		} finally {
			setLoading(false)
		}
	}

	return (
		<div className="min-h-screen flex items-center justify-center bg-linear-to-br from-emerald-50 via-teal-50 to-cyan-50 dark:from-slate-900 dark:via-slate-800 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
			{/* Theme Toggle Button - Enhanced Visibility */}
			<button
				onClick={toggleTheme}
				className="fixed top-6 right-6 p-3 bg-white dark:bg-slate-700 border-2 border-gray-300 dark:border-slate-600 rounded-full shadow-lg hover:shadow-xl hover:border-emerald-500 dark:hover:border-emerald-400 transition-all duration-300 z-50"
				aria-label="Toggle theme"
			>
				{isDarkMode ? (
					<Sun className="h-6 w-6 text-amber-500" />
				) : (
					<Moon className="h-6 w-6 text-indigo-600" />
				)}
			</button>

			<div className="max-w-md w-full space-y-8 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-10 border border-gray-100 dark:border-slate-700 transition-colors duration-300">
				<div className="text-center">
					<div className="flex justify-center">
						<div className="bg-linear-to-r from-emerald-600 via-teal-500 to-cyan-500 p-3 rounded-full shadow-lg">
							<TrendingUp className="h-12 w-12 text-white" />
						</div>
					</div>
					<h2 className="mt-6 text-4xl font-extrabold bg-linear-to-r from-emerald-600 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
						FinanceBot
					</h2>
					<p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
						Your intelligent financial assistant
					</p>
				</div>

				<form className="mt-8 space-y-6" onSubmit={handleSubmit}>
					{error && (
						<div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
							<p className="text-sm text-red-700">{error}</p>
						</div>
					)}

					<div className="space-y-4">
						<div>
							<label
								htmlFor="email"
								className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
							>
								Email Address
							</label>
							<div className="relative">
								<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
									<Mail className="h-5 w-5 text-gray-400 dark:text-gray-500" />
								</div>
								<input
									id="email"
									name="email"
									type="email"
									required
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									className="appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-slate-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white bg-white dark:bg-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
									placeholder="you@example.com"
								/>
							</div>
						</div>

						<div>
							<label
								htmlFor="password"
								className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
							>
								Password
							</label>
							<div className="relative">
								<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
									<Lock className="h-5 w-5 text-gray-400 dark:text-gray-500" />
								</div>
								<input
									id="password"
									name="password"
									type="password"
									required
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									className="appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-slate-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white bg-white dark:bg-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
									placeholder="Enter your password"
								/>
							</div>
						</div>
					</div>

					<div>
						<button
							type="submit"
							disabled={loading}
							className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-lg text-white bg-linear-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 dark:ring-offset-slate-800 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
						>
							{loading ? "Signing in..." : "Sign in"}
						</button>
					</div>

					<div className="text-center">
						<p className="text-sm text-gray-600 dark:text-gray-400">
							Don't have an account?{" "}
							<Link
								to="/signup"
								className="font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 transition-colors"
							>
								Sign up now
							</Link>
						</p>
					</div>
				</form>
			</div>
		</div>
	)
}

export default Login
