import React from "react"
import { BarChart3 } from "lucide-react"

interface StockChartProps {
	symbol: string
}

const StockChart: React.FC<StockChartProps> = ({ symbol }) => {
	return (
		<div className="bg-white rounded-xl shadow-lg p-6">
			<h2 className="text-xl font-bold mb-4 flex items-center">
				<BarChart3 className="h-5 w-5 mr-2 text-blue-600" />
				{symbol} Chart
			</h2>
			<div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg p-8 text-center">
				<BarChart3 className="h-16 w-16 mx-auto text-blue-400 mb-4" />
				<p className="text-sm text-gray-600 mb-2">
					Interactive chart coming soon!
				</p>
				<p className="text-xs text-gray-500">
					This will display real-time price movements and technical indicators
				</p>
			</div>

			<div className="mt-4 grid grid-cols-3 gap-2">
				<button className="px-3 py-2 text-sm bg-gray-100 hover:bg-blue-600 hover:text-white rounded-lg transition-colors">
					1D
				</button>
				<button className="px-3 py-2 text-sm bg-gray-100 hover:bg-blue-600 hover:text-white rounded-lg transition-colors">
					1W
				</button>
				<button className="px-3 py-2 text-sm bg-gray-100 hover:bg-blue-600 hover:text-white rounded-lg transition-colors">
					1M
				</button>
			</div>
		</div>
	)
}

export default StockChart
