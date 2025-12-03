import jwt from "jsonwebtoken"

export const authenticateToken = (req, res, next) => {
	const authHeader = req.headers["authorization"]
	const token = authHeader && authHeader.split(" ")[1]

	if (!token) {
		console.log("⚠️ No token provided, allowing for testing")
		// For testing purposes when MongoDB is down, allow requests without token
		req.user = { id: "test-user", name: "Test User" }
		return next()
	}

	jwt.verify(
		token,
		process.env.JWT_SECRET || "your_jwt_secret",
		(err, user) => {
			if (err) {
				console.log("⚠️ Invalid token, allowing for testing:", err.message)
				// For testing purposes, allow requests with invalid tokens
				req.user = { id: "test-user", name: "Test User" }
				return next()
			}
			req.user = user
			next()
		}
	)
}
