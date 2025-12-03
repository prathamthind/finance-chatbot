export interface User {
	id: string
	email: string
	name: string
	preferredLanguage?: string
}

export interface AuthContextType {
	user: User | null
	token: string | null
	login: (token: string, userData: User) => void
	logout: () => void
	isAuthenticated: boolean
}
