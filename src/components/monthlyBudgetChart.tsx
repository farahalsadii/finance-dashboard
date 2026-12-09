
import type { budgetChartProps } from "../types/props";

function MonthlyBudgetChart({
    expenses,
    remaining,
    budget
}: budgetChartProps) {

    const expensesPercentage = budget > 0
        ? (expenses / budget) * 100
        : 0;

    const progressWidth = Math.min(expensesPercentage, 100);

    const overBudget = Math.max(expenses - budget, 0);

    return (
        <div className="chart-card">
            <h2>Monthly Budget</h2>

            {/* Monthly expenses */}
            <div className="budget-progress">
                <div className="budget-label">
                    <strong>Expenses</strong>
                    <span>
                        ${expenses.toLocaleString()} / ${budget.toLocaleString()}
                    </span>
                </div>

                <div className="progress-track">
                    <div
                        className={`progress-fill ${
                            expensesPercentage > 100
                                ? "over-budget-fill"
                                : "expenses-fill"
                        }`}
                        style={{ width: `${progressWidth}%` }}
                    />
                </div>

                <span className="percentage">
                    {expensesPercentage.toFixed(1)}% spent
                </span>

                {overBudget > 0 && (
                    <p className="over-budget-message">
                        Over budget by ${overBudget.toLocaleString()}
                    </p>
                )}
            </div>

            {/* Currently available balance */}
            <div className="budget-progress">
                <div className="budget-label">
                    <strong>Available Balance</strong>
                    <span>
                        ${remaining.toLocaleString()}
                    </span>
                </div>

                <p className="available-description">
                    Current available balance across budget categories.
                    May include money carried over from previous months.
                </p>
            </div>
        </div>
    );
}

export default MonthlyBudgetChart;
