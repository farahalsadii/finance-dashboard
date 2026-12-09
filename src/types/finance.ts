export type Transaction = {
    id: string;
    memo: string | null;
    amount: number;
    type: "income" | "expense";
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