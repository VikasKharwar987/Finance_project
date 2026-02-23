import LandingPage from '../src/pages/LandingPage'
import Login from '../src/pages/Login'
import Signup from "./pages/Signup"
import Dashboard from "./pages/Dashboard"
import Transaction from "./pages/New_transaction"
import TransactionHistory from "./pages/TransactionHistory"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard/>} />
        <Route path="/create_transaction" element={<Transaction/>}/>
        <Route path="/transactions" element={<TransactionHistory/>}/>
      </Routes>
    </Router>
  );
}

export default App;
