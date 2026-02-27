import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Register() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  const handleSendOtp = (e) => {
    e.preventDefault();

    // API call to Django backend to send OTP
    // await axios.post("/api/send-otp/", { phone })

    navigate("/verify-otp", { state: { fullName, phone } });
  };

  return (
    <div className="auth-container">
      <h2>Register</h2>

      <form onSubmit={handleSendOtp}>
        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />

        <input
          type="tel"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          required
        />

        <button type="submit">Send OTP</button>
      </form>
    </div>
  );
}

export default Register;