import React, { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../hooks/useAuth"
import { useTheme } from "../hooks/useTheme"
import { TrendingUp, Mail, Lock, User, Globe, Moon, Sun } from "lucide-react"
import axios from "axios"

const Signup: React.FC = () => {
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		password: "",
		confirmPassword: "",
		preferredLanguage: "en",
	})
	const [error, setError] = useState("")
	const [loading, setLoading] = useState(false)
	const { login } = useAuth()
	const { isDarkMode, toggleTheme } = useTheme()
	const navigate = useNavigate()

	const languages = [
		{ code: "en", name: "English" },
		{ code: "hi", name: "हिंदी (Hindi)" },
		{ code: "ta", name: "தமிழ் (Tamil)" },
		{ code: "te", name: "తెలుగు (Telugu)" },
		{ code: "bn", name: "বাংলা (Bengali)" },
		{ code: "mr", name: "मराठी (Marathi)" },
	]

	const handleChange = (
		e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
	) => {
		setFormData({
			...formData,
			[e.target.name]: e.target.value,
		})
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setError("")

		if (formData.password !== formData.confirmPassword) {
			setError("Passwords do not match")
			return
		}

		if (formData.password.length < 6) {
			setError("Password must be at least 6 characters")
			return
		}

		setLoading(true)

		try {
			const response = await axios.post(
				"http://localhost:5000/api/auth/register",
				{
					name: formData.name,
					email: formData.email,
					password: formData.password,
					preferredLanguage: formData.preferredLanguage,
				}
			)

			login(response.data.token, response.data.user)
			navigate("/dashboard")
		} catch (err: unknown) {
			if (axios.isAxiosError(err)) {
				setError(err.response?.data?.message || "Registration failed")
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
						Join FinanceBot
					</h2>
					<p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
						Create your account to get started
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
								htmlFor="name"
								className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
							>
								Full Name
							</label>
							<div className="relative">
								<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
									<User className="h-5 w-5 text-gray-400 dark:text-gray-500" />
								</div>
								<input
									id="name"
									name="name"
									type="text"
									required
									value={formData.name}
									onChange={handleChange}
									className="appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-slate-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white bg-white dark:bg-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
									placeholder="John Doe"
								/>
							</div>
						</div>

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
									value={formData.email}
									onChange={handleChange}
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
									value={formData.password}
									onChange={handleChange}
									className="appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-slate-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white bg-white dark:bg-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
									placeholder="At least 6 characters"
								/>
							</div>
						</div>

						<div>
							<label
								htmlFor="confirmPassword"
								className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
							>
								Confirm Password
							</label>
							<div className="relative">
								<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
									<Lock className="h-5 w-5 text-gray-400 dark:text-gray-500" />
								</div>
								<input
									id="confirmPassword"
									name="confirmPassword"
									type="password"
									required
									value={formData.confirmPassword}
									onChange={handleChange}
									className="appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-slate-600 placeholder-gray-500 dark:placeholder-gray-400 text-gray-900 dark:text-white bg-white dark:bg-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
									placeholder="Confirm your password"
								/>
							</div>
						</div>

						<div>
							<label
								htmlFor="preferredLanguage"
								className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
							>
								Preferred Language
							</label>
							<div className="relative">
								<div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
									<Globe className="h-5 w-5 text-gray-400 dark:text-gray-500" />
								</div>
								<select
									id="preferredLanguage"
									name="preferredLanguage"
									value={formData.preferredLanguage}
									onChange={handleChange}
									className="appearance-none relative block w-full pl-10 pr-3 py-3 border border-gray-300 dark:border-slate-600 text-gray-900 dark:text-white bg-white dark:bg-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
								>
									{languages.map((lang) => (
										<option key={lang.code} value={lang.code}>
											{lang.name}
										</option>
									))}
								</select>
							</div>
						</div>
					</div>

					<div>
						<button
							type="submit"
							disabled={loading}
							className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-lg text-white bg-linear-to-r from-emerald-600 to-teal-500 hover:from-emerald-700 hover:to-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 dark:ring-offset-slate-800 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
						>
							{loading ? "Creating account..." : "Sign up"}
						</button>
					</div>

					<div className="text-center">
						<p className="text-sm text-gray-600 dark:text-gray-400">
							Already have an account?{" "}
							<Link
								to="/login"
								className="font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 transition-colors"
							>
								Sign in
							</Link>
						</p>
					</div>
				</form>
			</div>
		</div>
	)
}

export default Signup
