import React from "react"
import {
	BrowserRouter as Router,
	Routes,
	Route,
	Navigate,
} from "react-router-dom"
import { ThemeProvider } from "./context/ThemeContext"
import { AuthProvider } from "./context/AuthContext"
import Login from "./pages/Login"
import Signup from "./pages/Signup"
import DashboardEnhanced from "./pages/DashboardEnhanced"

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({
	children,
}) => {
	// Always allow access since we set demo authentication in AuthProvider
	return <>{children}</>
}

function App() {
	return (
		<AuthProvider>
			<ThemeProvider>
				<Router>
					<Routes>
						<Route path="/login" element={<Login />} />
						<Route path="/signup" element={<Signup />} />
						<Route
							path="/dashboard"
							element={
								<PrivateRoute>
									<DashboardEnhanced />
								</PrivateRoute>
							}
						/>
						<Route path="/" element={<Navigate to="/dashboard" />} />
					</Routes>
				</Router>
			</ThemeProvider>
		</AuthProvider>
	)
}

export default App
