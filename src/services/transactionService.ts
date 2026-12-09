import budgetApi from "./budgetApi";
import type { Transaction } from "../types/finance";
import type { BudgetTransactionsResponse } from "../types/props";


export async function getTransactions(): Promise<Transaction[]> {
    const response = await budgetApi.get<BudgetTransactionsResponse>(
        `/plans/${import.meta.env.VITE_YNAB_PLAN_ID}/transactions`
    );

    const transactions = response.data.data.transactions;

    return transactions.map((item) => ({
        id: item.id,
        title: item.payee_name ?? "Transaction",
        date: item.date,
        amount: Math.abs(item.amount_currency),
        type: item.amount_currency >= 0 ? "income" : "expense",
        category: item.category_name ?? "Uncategorized",
        memo: item.memo
    }));
}