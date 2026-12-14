import budgetApi from "./budgetApi";
import type { Debt, ScheduledTransaction } from "../types/finance";
import type { BudgetAccountsResponse, BudgetScheduledTransactionsResponse } from "../types/props";



export async function getDebts(month?: string): Promise<Debt[]> {
    const planId = import.meta.env.VITE_YNAB_PLAN_ID;

    const response = await budgetApi.get<BudgetAccountsResponse>(
        `/plans/${planId}/accounts`
    );

    const accounts = response.data.data.accounts;

    const selectedMonth = month ?? new Date().toISOString().slice(0, 7);
    const monthKey = `${selectedMonth}-01`;

    return accounts
        .filter((account) =>
            account.type === "personalLoan" && !account.closed
        )
        .map((account) => ({
            id: account.id,
            name: account.name,
            remainingAmount: Math.abs(account.balance_currency),

            paymentAmount:
                (account.debt_minimum_payments?.[monthKey] ?? 0) / 1000,

            interestRate:
                account.debt_interest_rates?.[monthKey] ?? null,
          
        }));
}

export async function getDebtNextPayments(): Promise<ScheduledTransaction[]> {
    const planId = import.meta.env.VITE_YNAB_PLAN_ID;

    const response = await budgetApi.get<BudgetScheduledTransactionsResponse>(
        `/plans/${planId}/scheduled_transactions`
    );
    return response.data.data.scheduled_transactions;
}
