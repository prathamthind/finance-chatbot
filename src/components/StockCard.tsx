import React from "react"
import { TrendingUp, TrendingDown, DollarSign, AlertCircle } from "lucide-react"

interface StockCardProps {
	symbol: string
	name?: string
	data: {
		c: number // Current price
		h: number // High
		l: number // Low
		o: number // Open
		pc: number // Previous close
	} | null
}

const StockCard: React.FC<StockCardProps> = ({ symbol, name, data }) => {
	// Handle case where data is unavailable
	if (!data || data.c === 0) {
		return (
			<div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl shadow-lg p-6">
				<div className="flex items-center space-x-3 mb-4">
					<AlertCircle className="h-6 w-6 text-amber-500" />
					<div>
						<h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">
							{symbol}
						</h3>
						{name && (
							<p className="text-sm text-gray-500 dark:text-gray-400">{name}</p>
						)}
					</div>
				</div>
				<div className="text-center py-6">
					<p className="text-sm text-gray-600 dark:text-gray-400">
						Data unavailable for this symbol
					</p>
					<p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
						This may be due to API limitations or unsupported exchange
					</p>
				</div>
			</div>
		)
	}

	const changePercent = ((data.c - data.pc) / data.pc) * 100
	const isPositive = changePercent >= 0

	return (
		<div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6">
			<div className="flex justify-between items-start mb-4">
				<div>
					<h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
						{symbol}
					</h3>
					<p className="text-sm text-gray-500 dark:text-gray-400">
						{name || "Real-time Quote"}
					</p>
				</div>
				<div
					className={`flex items-center space-x-1 px-3 py-1 rounded-full ${
						isPositive
							? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
							: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
					}`}
				>
					{isPositive ? (
						<TrendingUp className="h-4 w-4" />
					) : (
						<TrendingDown className="h-4 w-4" />
					)}
					<span className="text-sm font-semibold">
						{isPositive ? "+" : ""}
						{changePercent.toFixed(2)}%
					</span>
				</div>
			</div>

			<div className="mb-4">
				<div className="flex items-baseline">
					<DollarSign className="h-6 w-6 text-gray-600 dark:text-gray-400" />
					<span className="text-4xl font-bold text-gray-900 dark:text-gray-100">
						{data.c.toFixed(2)}
					</span>
				</div>
				<p
					className={`text-sm mt-1 ${
						isPositive
							? "text-emerald-600 dark:text-emerald-400"
							: "text-red-600 dark:text-red-400"
					}`}
				>
					{isPositive ? "+" : ""}
					{(data.c - data.pc).toFixed(2)} from previous close
				</p>
			</div>

			<div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200 dark:border-slate-700">
				<div>
					<p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Open</p>
					<p className="text-lg font-semibold text-gray-800 dark:text-gray-200">
						${data.o.toFixed(2)}
					</p>
				</div>
				<div>
					<p className="text-xs text-gray-500 dark:text-gray-400 mb-1">High</p>
					<p className="text-lg font-semibold text-emerald-600 dark:text-emerald-400">
						${data.h.toFixed(2)}
					</p>
				</div>
				<div>
					<p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Low</p>
					<p className="text-lg font-semibold text-red-600 dark:text-red-400">
						${data.l.toFixed(2)}
					</p>
				</div>
				<div>
					<p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
						Prev Close
					</p>
					<p className="text-lg font-semibold text-gray-800 dark:text-gray-200">
						${data.pc.toFixed(2)}
					</p>
				</div>
			</div>
		</div>
	)
}

export default StockCard
