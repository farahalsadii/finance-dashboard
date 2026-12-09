import { Route, Routes } from "react-router";
import Overview from "./pages/overview";
import Transactions from "./pages/transactions";
import DashboardLayout from "./layout/dashboardLayout";
import Debts from "./pages/debts";
import ExchangeRate from "./pages/exchangeRates";

function App() {
    return (
        <Routes>
            <Route element={<DashboardLayout />}>
                <Route path="/" element={<Overview />}></Route>
                <Route path="/transactions" element={<Transactions />}></Route>
                <Route path="/debts" element={<Debts />}></Route>
                <Route path="/exchangeRates" element={<ExchangeRate />}></Route>
            </Route>
        </Routes>
    )
}

export default App
