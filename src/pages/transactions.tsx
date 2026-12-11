
import { useQuery } from "@tanstack/react-query";
import { getTransactions } from "../services/transactionService";
import type { Transaction } from "../types/finance";
// import "./Transactions.css";

function Transactions() {
    const planId = import.meta.env.VITE_YNAB_PLAN_ID;
    const transactionsQuery = useQuery({
        queryKey: ["transactions", planId],
        queryFn: getTransactions
    });

    if (transactionsQuery.isPending) return <p>Loading transactions...</p>;
    if (transactionsQuery.isError) return <p>Failed to fetch transactions: {transactionsQuery.error.message}</p>;

    const transactions = transactionsQuery.data;
    const sortedTransactions = [...transactions].sort(
        (a, b) => b.date.localeCompare(a.date)
    );

    const formatDate = (date: string) => {
        return new Date(date + "T00:00:00").toLocaleDateString(
            "en-US",
            {
                month: "short",
                day: "numeric",
                year: "numeric"
            }
        );
    };

    const formatAmount = (transaction: Transaction) => {
        const sign = transaction.direction === "inflow" ? "+" : "-";

        return `${sign}$${transaction.amount.toLocaleString(
            "en-US",
            { minimumFractionDigits: 2 }
        )}`;
    };

    return (
        <div className="transactions-page">

            <div className="transactions-header">
                <div>
                    <h1>Transactions</h1>
                    <p>View and filter your income and expenses.</p>
                </div>
            </div>

            <div className="transactions-table-container">
                <table className="transactions-table">

                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Category</th>
                            <th>Amount</th>
                        </tr>
                    </thead>

                    <tbody>
                        {sortedTransactions.map(transaction => (
                            <tr key={transaction.id}>
                                <td>{formatDate(transaction.date)}</td>

                                <td className="transaction-description">
                                    {transaction.memo}
                                </td>

                                <td>
                                    <span className={`category-badge ${transaction.category.toLowerCase()}`}>
                                        {transaction.category}
                                    </span>
                                </td>

                                <td className={
                                    transaction.type === "income"
                                        ? "income-amount"
                                        : transaction.type === "expense"
                                            ? "expense-amount"
                                            : undefined
                                }>
                                    {formatAmount(transaction)}
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>

                {transactions.length === 0 && (
                    <p className="empty-transactions">
                        No transactions found.
                    </p>
                )}
            </div>
        </div>
    );
}

export default Transactions;
