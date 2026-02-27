import Layout from "../components/Layout";
import { Link } from "react-router-dom";

function AdminLogin() {
  return (
    <Layout>
      <div className="login-container">
        <h2>Admin Login</h2>
        <input type="text" placeholder="Admin ID" />
        <input type="password" placeholder="Password" />
        <button>Login as Admin</button>
        <p className="register-text">
        Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </Layout>
  );
}

export default AdminLogin;