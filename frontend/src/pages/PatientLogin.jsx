import Layout from "../components/Layout";
import { Link } from "react-router-dom";

function PatientLogin() {
  return (
    <Layout>
      <div className="login-container">
        <h2>Patient Login</h2>
        <input type="text" placeholder="Email or Phone" />
        <input type="password" placeholder="Password" />
        <button>Login as Patient</button>
        <p className="register-text">
            Don't have an account? <Link to="/register">Register here</Link>
            </p>
      </div>
    </Layout>
  );
}

export default PatientLogin;