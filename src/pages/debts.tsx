import { useQuery } from "@tanstack/react-query";
import { getDebtNextPayments, getDebts } from "../services/debtService";
// import "./Debts.css";

function Debts() {
    const planId = import.meta.env.VITE_YNAB_PLAN_ID;
    const debtsQuery = useQuery({
        queryKey: ["debts", planId],
        queryFn: () => getDebts()
    });

    const nextPaymentsQuery = useQuery({
        queryKey: ["nextDebtPayments", planId],
        queryFn: () => getDebtNextPayments()
    });

    if (debtsQuery.isPending) return <p>Loading debts...</p>;
    if (debtsQuery.isError) return <p>Failed to fetch debts: {debtsQuery.error.message}</p>;
    if (nextPaymentsQuery.isPending) {
        return <p>Loading upcoming payments...</p>;
    }

    if (nextPaymentsQuery.isError) {
        return <p>Failed to fetch payments: {nextPaymentsQuery.error.message}</p>;
    }
    const debts = debtsQuery.data;
    const nextPayments = nextPaymentsQuery.data;

    const totalDebt = debts.reduce(
        (total, debt) => total + debt.remainingAmount,
        0
    );

    return (
        <div className="debts-page">
            <div className="debts-header">
                <h1>Debts</h1>
                <p>Track your outstanding debts and upcoming payments.</p>
            </div>

            <div className="debts-table-container">
                <table className="debts-table">
                    <thead>
                        <tr>
                            <th>Creditor</th>
                            <th>Outstanding Balance</th>
                            <th>Next Payment</th>
                            <th>Amount</th>
                        </tr>
                    </thead>

                    <tbody>
                        {debts.map(debt => (
                            <tr key={debt.id}>
                                <td className="creditor-name">
                                    💳 {debt.name}
                                </td>

                                <td>
                                    ${debt.remainingAmount.toLocaleString(
                                        "en-US",
                                        { minimumFractionDigits: 2 }
                                    )}
                                </td>

                                <td>
                                    {nextPayments
                                        .filter((payment) =>
                                            payment.account_id === debt.id ||
                                            payment.transfer_account_id === debt.id
                                        )
                                        .sort((a, b) => a.date_next.localeCompare(b.date_next))[0]
                                        ?.date_next ?? "N/A"}
                                </td>

                                <td className="payment-amount">
                                    ${debt.paymentAmount.toLocaleString(
                                        "en-US",
                                        { minimumFractionDigits: 2 }
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {debts.length === 0 && (
                    <p className="empty-debts">
                        No debts found.
                    </p>
                )}
            </div>

            <div className="total-debt">
                <strong>Total Outstanding Debt</strong>

                <strong>
                    ${totalDebt.toLocaleString("en-US", {
                        minimumFractionDigits: 2
                    })}
                </strong>
            </div>
        </div>
    );
}

export default Debts;