export type budgetChartProps = {
    expenses: number;
    remaining: number;
    budget: number;
};

export type expensesChartProps = {
    data: {
        name: string;
        value: number;
    }[];
    total: number;
};
export type StatusProps = {
  status: 'loading' | 'success' | 'error' | 'idle';
  error: string | null;
};
export type BudgetAccountsResponse = {
    data: {
        accounts: {
            id: string;
            name: string;
            type: string;
            closed: boolean;
            balance_currency: number;
            debt_minimum_payments?: Record<string, number>;
            debt_interest_rates?: Record<string, number>;
        }[];
    };
};
export type BudgetTransactionsResponse = {
    data: {
        transactions: {
            id: string;
            payee_name: string | null;
            date: string;
            amount_currency: number;
            category_name: string | null;
            memo: string | null;
        }[];
    };
};
