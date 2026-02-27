import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();
  return (
    <div className="home">

      {/* HEADER */}
      <header className="header">
        <div className="header-left">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
            alt="Government of India"
            className="gov-logo"
          />
        </div>

        <div className="header-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2966/2966480.png"
            alt="HealthKosh Logo"
            className="app-logo"
          />
          <h2>HealthKosh</h2>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>Your Health, Our Priority</h1>
          <p>
            Secure digital healthcare platform connecting patients,
            doctors and administrators nationwide.
          </p>

          <div className="hero-buttons">
            <button
                className="patient-btn"
                onClick={() => navigate("/patient-login")}
            >
                Patient Login
            </button>

            <button
                className="doctor-btn"
                onClick={() => navigate("/doctor-login")}
            >
                Doctor Login
            </button>

            <button
                className="admin-btn"
                onClick={() => navigate("/admin-login")}
            >
                Admin Login
            </button>
            </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        © 2026 HealthKosh | Ministry of Health & Family Welfare | Government of India
      </footer>

    </div>
  );
}

export default Home;