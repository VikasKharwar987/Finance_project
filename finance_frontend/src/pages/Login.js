import "./Auth.css";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => { 
    if (!email || !password) {
      alert("Please fill the details");
      e.preventDefault();
      return;
    }
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.access_token);
        alert("Login Successful");
        navigate("/");
      } else {
        alert(data.msg || data.message || "Login failed");
      }
    } catch (error) {
      console.log(error);
      alert("An error occurred during login");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={handleLogin}>
        <h2>Login to FinRisk AI</h2>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setemail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
        />

        <button className="auth-btn" type="submit">
          Login
        </button>

        <p>
          Don't have an account? <span>Sign Up</span>
        </p>
      </form>
    </div>
  );
}

export default Login;