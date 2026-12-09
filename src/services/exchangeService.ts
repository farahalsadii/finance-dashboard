import type { ExchangeRate } from "../types/finance";
import exchangeApi from "./exchangeApi";

export async function getExchangeRateHistory(
    from: string,
    to: string
): Promise<ExchangeRate[]> {

    const endDate = new Date();
    const startDate = new Date();

    startDate.setDate(endDate.getDate() - 30);

    const formatDate = (date: Date) =>
        date.toISOString().slice(0, 10);

    const response = await exchangeApi.get("/rates", {
        params: {
            base: from,
            quotes: to,
            from: formatDate(startDate),
            to: formatDate(endDate)
        }
    });
    return response.data;
}
