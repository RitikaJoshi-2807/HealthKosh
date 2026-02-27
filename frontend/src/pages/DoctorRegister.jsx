function DoctorRegister() {
  const [specialization, setSpecialization] = useState("");
  const [license, setLicense] = useState("");

  return (
    <div className="auth-container">
      <h2>Doctor Registration</h2>

      <form>
        <input placeholder="Specialization" />
        <input placeholder="Medical License Number" />
        <input placeholder="Experience (Years)" />
        <button>Complete Registration</button>
      </form>
    </div>
  );
}