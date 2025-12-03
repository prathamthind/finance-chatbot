import React from "react"
import { Volume2, Bot, User } from "lucide-react"

interface Message {
	role: "user" | "assistant"
	content: string
	timestamp: Date
}

interface ChatMessageProps {
	message: Message
	onSpeak: (text: string) => void
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, onSpeak }) => {
	const isUser = message.role === "user"

	return (
		<div
			className={`flex ${
				isUser ? "justify-end" : "justify-start"
			} animate-fade-in`}
		>
			<div
				className={`flex items-start space-x-2 max-w-[80%] ${
					isUser ? "flex-row-reverse space-x-reverse" : ""
				}`}
			>
				<div
					className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
						isUser ? "bg-blue-600" : "bg-linear-to-r from-cyan-500 to-blue-600"
					}`}
				>
					{isUser ? (
						<User className="h-5 w-5 text-white" />
					) : (
						<Bot className="h-5 w-5 text-white" />
					)}
				</div>

				<div className="flex flex-col">
					<div
						className={`rounded-lg px-4 py-3 ${
							isUser
								? "bg-blue-600 text-white rounded-tr-none"
								: "bg-white dark:bg-slate-700 text-gray-800 dark:text-gray-100 shadow-md rounded-tl-none border border-gray-200 dark:border-slate-600"
						}`}
					>
						<p className="text-sm leading-relaxed whitespace-pre-wrap">
							{message.content}
						</p>
					</div>

					<div className="flex items-center space-x-2 mt-1 px-1">
						<span className="text-xs text-gray-500 dark:text-gray-400">
							{message.timestamp.toLocaleTimeString([], {
								hour: "2-digit",
								minute: "2-digit",
							})}
						</span>
						{!isUser && (
							<button
								onClick={() => onSpeak(message.content)}
								className="text-gray-400 dark:text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
								title="Listen to this message"
							>
								<Volume2 className="h-4 w-4" />
							</button>
						)}
					</div>
				</div>
			</div>
		</div>
	)
}

export default ChatMessage
