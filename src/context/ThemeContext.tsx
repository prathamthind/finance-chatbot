import React, { useState, useEffect } from "react"
import { ThemeContext } from "./ThemeContextDefinition"

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	const [isDarkMode, setIsDarkMode] = useState(() => {
		const saved = localStorage.getItem("darkMode")
		return saved ? JSON.parse(saved) : false
	})

	useEffect(() => {
		localStorage.setItem("darkMode", JSON.stringify(isDarkMode))
		console.log("Dark mode:", isDarkMode)
		if (isDarkMode) {
			document.documentElement.classList.add("dark")
			console.log("Added dark class to html")
		} else {
			document.documentElement.classList.remove("dark")
			console.log("Removed dark class from html")
		}
	}, [isDarkMode])

	const toggleTheme = () => {
		console.log("Toggle theme called, current isDarkMode:", isDarkMode)
		setIsDarkMode((prev: boolean) => !prev)
	}

	return (
		<ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
			{children}
		</ThemeContext.Provider>
	)
}
