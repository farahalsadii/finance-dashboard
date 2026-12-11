
import budgetApi from "./budgetApi";
import type { Transaction } from "../types/finance";
import type { BudgetTransactionsResponse } from "../types/props";

export async function getTransactions(): Promise<Transaction[]> {
    const response = await budgetApi.get<BudgetTransactionsResponse>(
        `/plans/${import.meta.env.VITE_YNAB_PLAN_ID}/transactions`
    );

    const transactions = response.data.data.transactions;

    return transactions.map((item) => {
        let type: Transaction["type"];

        if (
            item.payee_name?.toLowerCase() === "starting balance" &&
            item.category_id === null
        ) {
            type = "startingBalance";
        } else if (
            item.transfer_account_id ||
            item.debt_transaction_type === "payment"
        ) {
            type = "transfer";
        } else if (item.amount_currency >= 0) {
            type = "income";
        } else {
            type = "expense";
        }

        return {
            id: item.id,
            title: item.payee_name ?? "Transaction",
            date: item.date,
            amount: Math.abs(item.amount_currency),
            type,
            direction: item.amount_currency >= 0 ? "inflow" : "outflow",
            accountId: item.account_id,
            categoryId: item.category_id,
            transferAccountId: item.transfer_account_id,
            transferTransactionId: item.transfer_transaction_id,
            debtTransactionType: item.debt_transaction_type,
            category: item.category_name ?? "Uncategorized",
            memo: item.memo
        };
    });
}
