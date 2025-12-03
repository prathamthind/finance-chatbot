/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	darkMode: "class",
	theme: {
		extend: {
			colors: {
				primary: {
					50: "#ecfdf5",
					100: "#d1fae5",
					200: "#a7f3d0",
					300: "#6ee7b7",
					400: "#34d399",
					500: "#10b981",
					600: "#059669",
					700: "#047857",
					800: "#065f46",
					900: "#064e3b",
				},
				secondary: {
					50: "#f0f9ff",
					100: "#e0f2fe",
					200: "#bae6fd",
					300: "#7dd3fc",
					400: "#38bdf8",
					500: "#0ea5e9",
					600: "#0284c7",
					700: "#0369a1",
					800: "#075985",
					900: "#0c4a6e",
				},
				accent: {
					50: "#fef3c7",
					100: "#fde68a",
					200: "#fcd34d",
					300: "#fbbf24",
					400: "#f59e0b",
					500: "#d97706",
					600: "#b45309",
					700: "#92400e",
					800: "#78350f",
					900: "#451a03",
				},
				dark: {
					bg: "#0f172a",
					card: "#1e293b",
					border: "#334155",
				},
			},
		},
	},
	plugins: [],
}
