import "./navbar.css";
import React, { useState } from "react";
import { Link } from "react-router-dom";

function DashboardNavbar() {
  const [MenuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="logo">FinRisk AI</div>
      <ul className={`nav-links ${MenuOpen ? "active" : ""}`}>
        <Link to="/dashboard">
          <li>Dashboard</li>
        </Link>
        <Link to="/transactions">
          <li style={{ textDecoration: "None" }}>Transactions</li>
        </Link>
        <li>Loans</li>
        <li className="mobile-buttons">
            <button className="login-btn">Create Transaction</button>
            <button className="signup-btn">Apply Loan</button>
        </li>
      </ul>
      <div className="nav-btn">
            <Link to="/create_transaction">
              <button className="login-btn">+ Create Transaction</button>
            </Link>
            <button className="signup-btn">Apply Loan</button>
            <Link to="/">
              <button className="logout-btn">LogOut</button>
            </Link>
      </div>
      <div className="hamburger" onClick={() => setMenuOpen(!MenuOpen)}>
        ☰
      </div>
    </nav>
  );
}

export default DashboardNavbar;
