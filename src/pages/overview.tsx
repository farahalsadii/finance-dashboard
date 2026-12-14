
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getTransactions } from "../services/transactionService";
import { getDebts } from "../services/debtService";
import ExpensesChart from "../components/expensesChart";
import MonthlyBudgetChart from "../components/monthlyBudgetChart";

function Overview() {
    const [selectedMonth, setSelectedMonth] = useState(
        new Date().toISOString().slice(0, 7)
    );

    const planId = import.meta.env.VITE_YNAB_PLAN_ID;
    const transactionsQuery = useQuery({
        queryKey: ["transactions", planId],
        queryFn: getTransactions
    });
    const debtsQuery = useQuery({
        queryKey: ["debts", planId],
        queryFn: () => getDebts()
    });

    if (
        transactionsQuery.isPending ||
        debtsQuery.isPending
    ) {
        return <p>Loading overview...</p>;
    }

    if (
        transactionsQuery.isError ||
        debtsQuery.isError
    ) {
        return <p>Unable to load financial data.</p>;
    }

    const transactions = transactionsQuery.data;
    const debts = debtsQuery.data;
    
    // Get transactions for the selected month
    const monthlyTransactions = transactions.filter(transaction =>
        transaction.date.startsWith(selectedMonth)
    );

    // Calculate monthly income
    const monthlyIncome = monthlyTransactions
        .filter(transaction => transaction.type === "income")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const debtAccountIds = new Set(debts.map(debt => debt.id));
    const taggedDebtPayments = monthlyTransactions.filter(
        transaction =>
            transaction.debtTransactionType === "payment" &&
            (debtAccountIds.has(transaction.accountId) ||
                (transaction.transferAccountId !== null &&
                    debtAccountIds.has(transaction.transferAccountId)))
    );
    const taggedPaymentIds = new Set(
        taggedDebtPayments.map(transaction => transaction.id)
    );
    const linkedDebtTransfers = monthlyTransactions.filter(
        transaction =>
            transaction.type === "transfer" &&
            transaction.direction === "outflow" &&
            transaction.transferAccountId !== null &&
            debtAccountIds.has(transaction.transferAccountId) &&
            (transaction.transferTransactionId === null ||
                !taggedPaymentIds.has(transaction.transferTransactionId))
    );
    const monthlyDebtPayments = [
        ...taggedDebtPayments,
        ...linkedDebtTransfers
    ].reduce(
        (total, transaction) => total + transaction.amount,
        0
    );

    // Calculate monthly expenses
    const monthlyExpenses = monthlyTransactions
        .filter(transaction => transaction.type === "expense")
        .reduce((total, transaction) => total + transaction.amount, 0);

    const remainingBudget =
        monthlyIncome - monthlyExpenses - monthlyDebtPayments;

    // Calculate all outstanding debt
    const totalDebt = debts.reduce(
        (total, debt) => total + debt.remainingAmount,
        0
    );

    // Group expenses by category for the chart
    const expensesByCategory = monthlyTransactions
        .filter(transaction => transaction.type === "expense")
        .reduce<Record<string, number>>((result, transaction) => {
            result[transaction.category] =
                (result[transaction.category] || 0) + transaction.amount;

            return result;
        }, {});
    const expensesChartData = Object.entries(expensesByCategory).map(
    ([category, amount]) => ({
        name: category,
        value: amount
    })
);
    return (
        <div className="overview">

            <div className="overview-header">
                <h1>Financial Overview</h1>

                <input
                    type="month"
                    value={selectedMonth}
                    onChange={e => setSelectedMonth(e.target.value)}
                />
            </div>

            <div className="summary-cards">

                <div className="summary-card">
                    <h3>Monthly Income</h3>
                    <h2>${monthlyIncome.toLocaleString()}</h2>
                </div>

                <div className="summary-card">
                    <h3>Monthly Expenses</h3>
                    <h2>${monthlyExpenses.toLocaleString()}</h2>
                </div>

                <div className="summary-card">
                    <h3>Monthly Debt Payments</h3>
                    <h2>${monthlyDebtPayments.toLocaleString()}</h2>
                </div>

                <div className="summary-card">
                    <h3>Remaining Budget</h3>
                    <h2>${remainingBudget.toLocaleString()}</h2>
                </div>

                <div className="summary-card">
                    <h3>Outstanding Debt</h3>
                    <h2>${totalDebt.toLocaleString()}</h2>
                </div>

            </div>

            <div className="overview-charts">    
    <ExpensesChart
        data={expensesChartData}
        total={monthlyExpenses}
    />

    <MonthlyBudgetChart
        income={monthlyIncome}
        expenses={monthlyExpenses}
        debtPayments={monthlyDebtPayments}
        remaining={remainingBudget}
    />
</div>

        </div>
    );
}

export default Overview;
