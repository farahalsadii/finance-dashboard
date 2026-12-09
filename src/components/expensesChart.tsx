
import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer
} from "recharts";
import type { expensesChartProps } from "../types/props";

const COLORS = [
    "#38B889",
    "#A7EFCB",
    "#A7CCF5",
    "#F9D978",
    "#A997F5",
    "#C5CBD3"
];

function ExpensesChart({ data, total }: expensesChartProps) {
    return (

        <div className="chart-card">
            <h2>Expenses by Category</h2>
            {data.length === 0 ? (
                <p>No expenses found for this month.</p>
            ) : (
                <div className="expenses-chart-content">
                    <div className="donut-container">
                        <ResponsiveContainer width="100%" height={220}>
                            <PieChart>
                                <Pie
                                    data={data}
                                    dataKey="value"
                                    nameKey="name"
                                    innerRadius={65}
                                    outerRadius={95}
                                    paddingAngle={2}
                                >
                                    {data.map((entry, index) => (
                                        <Cell
                                            key={entry.name}
                                            fill={COLORS[index % COLORS.length]}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip
                                    formatter={(value) =>
                                        `$${Number(value).toLocaleString()}`
                                    }
                                />
                            </PieChart>
                        </ResponsiveContainer>

                        <div className="donut-center">
                            <strong>
                                ${total.toLocaleString()}
                            </strong>
                            <span>Total Expenses</span>
                        </div>
                    </div>

                    <div className="expenses-legend">
                        {data.map((item, index) => {
                            const percentage = total > 0
                                ? (item.value / total) * 100
                                : 0;

                            return (
                                <div className="legend-item" key={item.name}>
                                    <div className="legend-name">
                                        <span
                                            className="legend-dot"
                                            style={{
                                                backgroundColor:
                                                    COLORS[index % COLORS.length]
                                            }}
                                        />
                                        {item.name}
                                    </div>

                                    <span>
                                        ${item.value.toLocaleString()}
                                    </span>

                                    <span>{percentage.toFixed(0)}%</span>
                                </div>
                            );
                        })}
                    </div>
                </div>)}
        </div>
    );
}

export default ExpensesChart;
