import budgetApi from './budgetApi';
import type { BudgetResponse } from '../types/finance';

export async function getMonthlyBudgets(
    planId: string,
    month: string
): Promise<BudgetResponse> {
    const formattedMonth = `${month}-01`;

    const response = await budgetApi.get(
        `/plans/${planId}/months/${formattedMonth}`
    );

  return response.data.data.month;
};