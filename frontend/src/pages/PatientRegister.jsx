import { useLocation } from "react-router-dom";
import { useState } from "react";

function PatientRegister() {
  const location = useLocation();
  const { fullName, phone } = location.state;

  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Send full registration data to backend
    // axios.post("/api/register-patient/", {...})
  };

  return (
    <div className="auth-container">
      <h2>Patient Registration</h2>

      <form onSubmit={handleSubmit}>
        <input type="text" value={fullName} readOnly />
        <input type="text" value={phone} readOnly />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <select onChange={(e) => setGender(e.target.value)}>
          <option>Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <button type="submit">Complete Registration</button>
      </form>
    </div>
  );
}

export default PatientRegister;