import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const { fullName, phone } = location.state;

  const handleVerify = (e) => {
    e.preventDefault();

    // API call to verify OTP
    // await axios.post("/api/verify-otp/", { phone, otp })

    navigate("/select-role", { state: { fullName, phone } });
  };

  return (
    <div className="auth-container">
      <h2>Verify OTP</h2>

      <form onSubmit={handleVerify}>
        <input
          type="text"
          placeholder="Enter 6-digit OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        <button type="submit">Verify</button>
      </form>
    </div>
  );
}

export default VerifyOtp;