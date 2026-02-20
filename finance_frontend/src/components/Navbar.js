import "./navbar.css";
import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [MenuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar">
      <div className="logo">FinRisk AI</div>
      <ul className={`nav-links ${MenuOpen ? "active" : ""}`}>
        <li>Features</li>
        <li>How it works</li>
        <li>About</li>
        <li className="mobile-buttons">
          <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>
          <Link to="/signup">
            <button className="signup-btn">Sign Up</button>
          </Link>
        </li>
      </ul>
      <div className="nav-btn">
        <Link to="/login">
            <button className="login-btn">Login</button>
          </Link>
          <Link to="/signup">
            <button className="signup-btn">Sign Up</button>
          </Link>
      </div>
      <div className="hamburger" onClick={() => setMenuOpen(!MenuOpen)}>
        ☰
      </div>
    </nav>
  );
}

export default Navbar;
