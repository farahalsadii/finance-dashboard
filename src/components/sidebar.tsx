
import { NavLink } from 'react-router'

function Sidebar() {
  return (
    <aside className="sidebar">

      <h2 className="sidebar-logo">
        Finance Dashboard
      </h2>

      <nav className="sidebar-nav">

        <NavLink to="/" end>
          Overview
        </NavLink>

        <NavLink to="/debts">
          Debts
        </NavLink>

        <NavLink to="/transactions">
          Transactions
        </NavLink>

        <NavLink to="/exchangeRates">
          Exchange Rates
        </NavLink>

      </nav>

    </aside>
  )
}

export default Sidebar
