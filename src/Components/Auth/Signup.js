import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {
  const [mobile, setMobile] = useState("");
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    console.log("Signup with mobile:", mobile);
    // later we’ll send OTP here via backend
    navigate("/verify-otp");
  };

  return (
    <div className="auth-container">
      <h2>Create Account</h2>
      <form onSubmit={handleSignup}>
        <input
          type="text"
          placeholder="Enter mobile number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          required
        />
        <button type="submit">Send OTP</button>
      </form>
    </div>
  );
};

export default Signup;
