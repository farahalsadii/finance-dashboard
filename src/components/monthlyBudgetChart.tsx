
import type { budgetChartProps } from "../types/props";

function MonthlyBudgetChart({
    income,
    expenses,
    debtPayments,
    remaining
}: budgetChartProps) {

    const expensesPercentage = income > 0
        ? (expenses / income) * 100
        : 0;
    const debtPaymentsPercentage = income > 0
        ? (debtPayments / income) * 100
        : 0;

    return (
        <div className="chart-card">
            <h2>Monthly Cash Flow</h2>

            <div className="budget-progress">
                <div className="budget-label">
                    <strong>Normal Expenses</strong>
                    <span>
                        ${expenses.toLocaleString()} / ${income.toLocaleString()} income
                    </span>
                </div>

                <div className="progress-track">
                    <div
                        className="progress-fill expenses-fill"
                        style={{ width: `${Math.min(expensesPercentage, 100)}%` }}
                    />
                </div>

                <span className="percentage">
                    {expensesPercentage.toFixed(1)}% of income
                </span>
            </div>

            <div className="budget-progress">
                <div className="budget-label">
                    <strong>Debt Payments</strong>
                    <span>
                        ${debtPayments.toLocaleString()} / ${income.toLocaleString()} income
                    </span>
                </div>

                <div className="progress-track">
                    <div
                        className="progress-fill remaining-fill"
                        style={{ width: `${Math.min(debtPaymentsPercentage, 100)}%` }}
                    />
                </div>

                <span className="percentage">
                    {debtPaymentsPercentage.toFixed(1)}% of income
                </span>
            </div>

            <div className="budget-label">
                <strong>Remaining after expenses and debt payments</strong>
                <strong>${remaining.toLocaleString()}</strong>
            </div>
        </div>
    );
}

export default MonthlyBudgetChart;
