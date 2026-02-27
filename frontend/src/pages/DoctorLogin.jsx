import Layout from "../components/Layout";
import { Link } from "react-router-dom";

function DoctorLogin() {
  return (
    <Layout>
      <div className="login-container">
        <h2>Doctor Login</h2>
        <input type="text" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button>Login as Doctor</button>
        <p className="register-text">
        Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </Layout>
  );
}

export default DoctorLogin;