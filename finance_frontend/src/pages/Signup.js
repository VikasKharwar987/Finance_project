import "./Auth.css";
import React, { useState } from "react";

function Signup() {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");

  const handleSignup = (e) => {
    if (!name || !email || !password) {
      alert("Enter the details");
      e.preventDefault();
      return;
    }
    e.preventDefault();
    fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        email: email,
        password: password,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
      })
      .catch((error) => {
        console.error("Error", error);
      });
  };
  return (
    <div className="auth-container" onSubmit={handleSignup}>
      <form className="auth-card">
        <h2>Create Account</h2>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setname(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setemail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setpassword(e.target.value)}
        />

        <button className="auth-btn" type="submit">
          Sign Up
        </button>

        <p>
          Already have an account? <span>Login</span>
        </p>
      </form>
    </div>
  );
}

export default Signup;
