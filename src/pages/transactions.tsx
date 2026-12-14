
import { useQuery } from "@tanstack/react-query";
import { getTransactions } from "../services/transactionService";
import type { Transaction } from "../types/finance";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
// import "./Transactions.css";

function Transactions() {
    const [startDate, setStartDate] = useState<Date | null>(null);
    const [endDate, setEndDate] = useState<Date | null>(null);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

    const planId = import.meta.env.VITE_YNAB_PLAN_ID;
    const transactionsQuery = useQuery({
        queryKey: ["transactions", planId],
        queryFn: getTransactions
    });

    if (transactionsQuery.isPending) return <p>Loading transactions...</p>;
    if (transactionsQuery.isError) return <p>Failed to fetch transactions: {transactionsQuery.error.message}</p>;

    const transactions = transactionsQuery.data;
 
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
    const filterTransactions = transactions.filter((transaction) => {
        const transactionDate = new Date(transaction.date + "T00:00:00");

        const isWithinDateRange =
            (!startDate || transactionDate >= startDate) &&
            (!endDate || transactionDate <= endDate);
        const isCategoryMatch = !selectedCategory || transaction.category === selectedCategory;

        return isWithinDateRange && isCategoryMatch;
    });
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
            <div className="filter-group">
            <div className="filter-date-range">
                <label htmlFor="date-range">Date Range:</label>

                <DatePicker
                    selectsRange
                    startDate={startDate}
                    endDate={endDate}
                    onChange={(dates) => {
                        const [start, end] = dates;
                        setStartDate(start);
                        setEndDate(end);
                    }}
                    dateFormat="MMM d, yyyy"
                    placeholderText="Select date range"
                    className="date-range-input"
                    id="date-range"
                    isClearable
                />
            </div>
            <div className="category-filter">
                <label htmlFor="category-filter">Category:</label>

                <select
                    id="category-filter"
                    className="category-select"
                    value={selectedCategory ?? ""}
                    onChange={(e) => setSelectedCategory(e.target.value || null)}
                >
                    <option value="">All Categories</option>

                    {Array.from(new Set(transactions.map(t => t.category))).map(category => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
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
                        {filterTransactions.map(transaction => (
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

                {filterTransactions.length === 0 && (
                    <p className="empty-transactions">
                        No transactions found.
                    </p>
                )}
            </div>
        </div>
    );
}

export default Transactions;
