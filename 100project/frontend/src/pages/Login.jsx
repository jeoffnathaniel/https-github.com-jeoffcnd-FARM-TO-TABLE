import "../css/Login.css";
import clouds from "../assets/login_cloud_asset.png"; 
import { useState } from "react";
import HeaderLogo from "../components/Header-logo";
import Footer from "../components/Footer";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

// import { useLogin } from "../../hooks/useLogin"
// import { useRegister } from "../../hooks/useRegister"

const Login = ({ setUserEmail, setUserType }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const response = await axios.post('api/auth/login', {
        email: email,
        password: password
      });

      if (response.data.token) {
        setUserEmail(email);
        localStorage.setItem("userEmail", email);
        localStorage.setItem("token", response.data.token);

        // Decode the token to get userType
        const decoded = jwtDecode(response.data.token);
        localStorage.setItem("userType", decoded.userType);
        setUserType(decoded.userType);
        console.log("Decoded token:", decoded.userType);

        if (decoded.userType === "merchant") {
          navigate('/view-orders');
          window.location.reload();
        } else {
          setUserEmail(email);
          setTimeout(() => navigate('/welcome'), 0);
        }
      } else {
        setError(response.data.message || "Login failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
    <HeaderLogo />
    <div className="login-page">
      <div className="login-container">
        <div className="login-form">
          <h2>LOG IN</h2>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit}>

            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
            />

            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password" 
              name="password" 
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              required
              minLength="6"
            />

            <button 
              type="submit" 
              className="login-btn" 
              disabled={isLoading}
            >
              {isLoading ? "LOGGING IN..." : "LOG IN"}
            </button>
            <div className="register-link">
            <p>Don't have an account? <a href="/register">Register</a></p>
          </div>
          </form>
        </div>

        <div className="login-img">
          <img src={clouds} alt="Image" />
        </div>
      </div>
    </div>
    <Footer />
    </div>
  );
};

export default Login;