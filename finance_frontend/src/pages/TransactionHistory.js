import { useEffect, useState } from "react";
import DashboardNavbar from "../components/DashboardNavbar";
import "./transactionHistory.css";

function TransactionHistory() {
  const [transactionHistory, setTransactionHistory] = useState([]);
  const [Filtertype, setFiltertype] = useState("all");

  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch("http://192.168.1.8:5000/transactions", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => setTransactionHistory(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredTransactions = transactionHistory.filter((txn) => {
    if (Filtertype === "all") return true;
    return txn[1] === Filtertype;
  });

  const totalIncome = transactionHistory
    .filter((txn) => txn[1] === "income")
    .reduce((sum, txn) => sum + Number(txn[2]), 0);

  const totalExpense = transactionHistory
    .filter((txn) => txn[1] === "expense")
    .reduce((sum, txn) => sum + Number(txn[2]), 0);

  const netBalance = totalIncome - totalExpense;

  return (
    <>
      <DashboardNavbar />

      <div className="history-container">
        <h2>Transaction History</h2>

        <div className="summary-cards">
          <div className="summary-card income-card">
            <h4>Total Income</h4>
            <p>₹ {totalIncome}</p>
          </div>

          <div className="summary-card expense-card">
            <h4>Total Expense</h4>
            <p>₹ {totalExpense}</p>
          </div>

          <div className="summary-card balance-card">
            <h4>Net Balance</h4>
            <p>₹ {netBalance}</p>
          </div>
        </div>

        <div className="filter-buttons">
          <button
            className={Filtertype === "all" ? "active" : ""}
            onClick={() => setFiltertype("all")}
          >
            All
          </button>

          <button
            className={
              Filtertype === "income" ? "active income-btn" : "income-btn"
            }
            onClick={() => setFiltertype("income")}
          >
            Received
          </button>

          <button
            className={
              Filtertype === "expense" ? "active expense-btn" : "expense-btn"
            }
            onClick={() => setFiltertype("expense")}
          >
            Paid
          </button>
        </div>

        <table className="transaction-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Type</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {filteredTransactions.map((txn, index) => (
              <tr key={index}>
                <td>{txn[0]}</td>
                <td
                  className={
                    txn[1] === "income" ? "income-text" : "expense-text"
                  }
                >
                  {txn[1].toUpperCase()}
                </td>
                <td
                  className={
                    txn[1] === "income" ? "income-text" : "expense-text"
                  }
                >
                  ₹ {txn[2]}
                </td>
                <td>{txn[3]}</td>
                <td>{txn[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default TransactionHistory;
