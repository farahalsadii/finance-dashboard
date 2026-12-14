export type budgetChartProps = {
    income: number;
    expenses: number;
    debtPayments: number;
    remaining: number;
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
            amount_currency?: number;
        }[];
    };
};

export type BudgetScheduledTransactionsResponse = {
    data: {
        scheduled_transactions: {
            id: string;
            amount_currency: number;
            date_first: string;
            date_next: string;
            account_id: string;
            transfer_account_id: string | null;
        }[];
    };
};
export type BudgetTransactionsResponse = {
    data: {
        transactions: {
            id: string;
            account_id: string;
            payee_name: string | null;
            date: string;
            amount_currency: number;
            category_id: string | null;
            category_name: string | null;
            memo: string | null;
            transfer_account_id: string | null;
            transfer_transaction_id: string | null;
            debt_transaction_type: string | null;

        }[];
    };
};
