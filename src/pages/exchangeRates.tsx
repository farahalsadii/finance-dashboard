
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer
} from "recharts";

import {
    getExchangeRateHistory,
} from "../services/exchangeService";

const currencies = [
    { code: "EUR", name: "Euro" },
    { code: "USD", name: "US Dollar" },
    { code: "JOD", name: "Jordanian Dinar" },
    { code: "GBP", name: "British Pound" },
    { code: "JPY", name: "Japanese Yen" },
    { code: "CAD", name: "Canadian Dollar" }
];

function ExchangeRates() {
    const [from, setFrom] = useState("EUR");
    const [to, setTo] = useState("USD");

    const ratesQuery = useQuery({
        queryKey: ["exchange-rate-history", from, to],
        queryFn: () => getExchangeRateHistory(from, to)
    });

    function swapCurrencies() {
        setFrom(to);
        setTo(from);
    }

    const chartData = ratesQuery.data?.map(rate => ({
        date: rate.date,
        displayDate: new Date(
            rate.date + "T00:00:00"
        ).toLocaleDateString("en-US", {
            month: "short",
            day: "numeric"
        }),
        rate: rate.rate
    }));

    const latestRate = ratesQuery.data && ratesQuery.data.length > 0
        ? ratesQuery.data[ratesQuery.data.length - 1].rate
        : null;

    return (
        <div className="exchange-page">

            <div className="exchange-header">
                <h1>Exchange Rates</h1>
                <p>Check currency exchange rates and view the recent trend.</p>
            </div>

            <div className="currency-selectors">

                <div className="currency-field">
                    <label>From</label>

                    <select
                        value={from}
                        onChange={e => setFrom(e.target.value)}
                    >
                        {currencies.map(currency => (
                            <option
                                key={currency.code}
                                value={currency.code}
                            >
                                {currency.code} - {currency.name}
                            </option>
                        ))}
                    </select>
                </div>

                <button
                    className="swap-button"
                    onClick={swapCurrencies}
                    title="Swap currencies"
                >
                    ⇄
                </button>

                <div className="currency-field">
                    <label>To</label>

                    <select
                        value={to}
                        onChange={e => setTo(e.target.value)}
                    >
                        {currencies.map(currency => (
                            <option
                                key={currency.code}
                                value={currency.code}
                            >
                                {currency.code} - {currency.name}
                            </option>
                        ))}
                    </select>
                </div>

            </div>

            {ratesQuery.isPending && <p>Loading exchange rates...</p>}

            {ratesQuery.isError && (
                <p className="exchange-error">
                    Unable to fetch exchange rates: {ratesQuery.error.message}
                </p>
            )}

            {ratesQuery.isSuccess && (
                <>
                    <div className="exchange-rate-card">

                        <h2>30-day exchange rate</h2>

                        {latestRate !== null && (
                            <div className="current-rate">
                                1 {from} = {latestRate.toFixed(4)} {to}
                            </div>
                        )}

                        {chartData && chartData.length > 0 ? (
                            <ResponsiveContainer width="100%" height={300}>
                                <LineChart data={chartData}>
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                    />

                                    <XAxis
                                        dataKey="displayDate"
                                        tick={{ fontSize: 11 }}
                                    />

                                    <YAxis
                                        domain={["auto", "auto"]}
                                        tick={{ fontSize: 11 }}
                                        width={60}
                                    />

                                    <Tooltip
                                        formatter={(value) => [
                                            Number(value).toFixed(4),
                                            `${from} / ${to}`
                                        ]}
                                    />

                                    <Line
                                        type="monotone"
                                        dataKey="rate"
                                        stroke="#45b98a"
                                        strokeWidth={3}
                                        dot={false}
                                        activeDot={{ r: 5 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        ) : (
                            <p>No exchange rate history available.</p>
                        )}

                    </div>
                </>
            )}

        </div>
    );
}

export default ExchangeRates;
