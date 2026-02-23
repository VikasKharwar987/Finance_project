import { useState } from "react";
import DashboardNavbar from "../components/DashboardNavbar";
import "./new_transaction.css";
import { useNavigate } from "react-router-dom";

function New_transaction() {

  const [type, setType] = useState("income");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!type || !amount || !category || !date || !paymentMethod) {
      alert("Please fill the full details");
      return;
    }

    const token = localStorage.getItem("token");

    try {
      const response = await fetch("http://192.168.1.8:5000/transaction", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        },
        body: JSON.stringify({
          type: type,
          amount: amount,
          category: category,
          date: date,
          paymentMethod: paymentMethod,
          discription: description, 
        })
      });

      const result = await response.json();
      if(result.message === "Not enough balance"){
        alert("Not enough Balance");
      }

      if (response.ok) {
        alert("Transaction added successfully!");
        navigate("/dashboard")
      } else {
        alert("Error: " + result.message);
      }
    } catch (error) {
      console.error("Fetch error:", error);
      alert("Failed to connect to server.");
    }
  };

  return (
    <>
      <DashboardNavbar />

      <div className="transaction-container">
        <div className="transaction-card">
          <h2>Add Transaction</h2>

          <form onSubmit={handleSubmit}>

            <div className="form-group">
              <label>Transaction Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            <div className="form-group">
              <label>Amount</label>
              <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} required>
                <option value="">Select category</option>
                <option value="Salary">Salary</option>
                <option value="Freelance">Freelance</option>
                <option value="Business">Business</option>
                <option value="Food">Shop</option>
                <option value="Rent">Rent</option>
                <option value="EMI">EMI</option>
                <option value="Shopping">Shopping</option>
                <option value="Travel">Travel</option>
                <option value="Utilities">Utilities</option>
                <option value="Medical">Medical</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label>Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Payment Method</label>
              <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)} required>
                <option value="">Select method</option>
                <option value="UPI">UPI</option>
                <option value="Debit Card">Debit Card</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </div>

            <div className="form-group">
              <label>Description (Optional)</label>
              <input
                type="text"
                placeholder="Enter description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button type="submit" className="submit-btn">
              Add Transaction
            </button>

          </form>
        </div>
      </div>
    </>
  );
}

export default New_transaction;