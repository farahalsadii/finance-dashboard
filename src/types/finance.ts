export type Transaction = {
    id: string;
    title: string;
    memo: string | null;
    amount: number;
    type: "income" | "expense" | "transfer" | "startingBalance";
    direction: "inflow" | "outflow";
    accountId: string;
    categoryId: string | null;
    transferAccountId: string | null;
    transferTransactionId: string | null;
    debtTransactionType: string | null;
    category: string;
    date: string;
};

export type Budget = {
    id: string;
    name: string;
    budgeted_currency: number;
    activity_currency: number;
    balance_currency: number;
};

export type BudgetResponse = {
    categories: Budget[];
};

export type Debt = {
    id: string;
    name: string;
    remainingAmount: number;
    paymentAmount: number;
    interestRate: number | null;
};

export type ExchangeRate = {
    date: string;
    base: string;
    quote: string;
    rate: number;
};
export type ScheduledTransaction = {
    id: string;
    amount_currency: number;
    date_first: string;
    date_next: string;
    account_id: string;
    transfer_account_id: string | null;
};