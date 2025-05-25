import "../css/Register.css";
import clouds from "../assets/reg_cloud_asset.png"; 
import { useState } from "react";
import HeaderLogo from "../components/Header-logo";
import Footer from "../components/Footer";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

// import { useLogin } from "../../hooks/useLogin"
// import { useRegister } from "../../hooks/useRegister"

const Register = ({ setUserEmail, setUserType }) => {
  const navigate = useNavigate();
  const [firstname, setFirstname] = useState("");
  const [middlename, setMiddlename] = useState(""); //optional
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setIsLoading(true);

    setError(null);

    try {
      const response = await axios.post('api/auth/register', {
        email: email,
        firstName: firstname,
        lastName: lastname,
        password: password,
        userType: 'customer', // default to customer for registration
        ...(middlename !== "" ? { middleName: middlename } : {}),
      });

      if (response.data.inserted) {
        // Registration successful
        // Redirect to welcome page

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

          setUserEmail(email);
          setTimeout(() => navigate('/welcome'), 0);
        
      } else {
        setError(response.data.message || "Login failed");
      }
        } catch (err) {
          setError(err.response?.data?.message || "Login failed. Please try again.");
        } finally {
          setIsLoading(false);
        }

      } else {
        setError(response.data.message || "Registration failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
    <HeaderLogo />
    <div className="register-page">
      <div className="register-container">
        <div className="register-form">
          <h2>REGISTER</h2>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="row-group">
              <div className="row-field">
                <label htmlFor="firstname">First Name</label>
                <input 
                  type="text" 
                  id="firstname" 
                  name="firstname" 
                  onChange={(e) => setFirstname(e.target.value)}
                  value={firstname}
                  required
                />
              </div>
              <div className="row-field">
                <label htmlFor="middlename">Middle Name</label>
                <input 
                  type="text" 
                  id="middlename" 
                  name="middlename" 
                  onChange={(e) => setMiddlename(e.target.value)}
                  value={middlename}
                />
              </div>
              <div className="row-field">
                <label htmlFor="lastname">Last Name</label>
                <input 
                  type="text" 
                  id="lastname" 
                  name="lastname" 
                  onChange={(e) => setLastname(e.target.value)}
                  value={lastname}
                  required
                />
              </div>
            </div>

            <label htmlFor="email">Email</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              required
            />
            <div className="row-group">
              <div className="row-field">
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

              </div>
              <div className="row-field">
              <label htmlFor="confirm-password">Confirm Password</label>
              <input 
                type="password" 
                id="confirm-password" 
                name="confirm-password" 
                onChange={(e) => setConfirmPassword(e.target.value)}
                value={confirmPassword}
                required
                minLength="6"
              />

              </div>


            </div>

            <button 
              type="submit" 
              className="register-btn" 
              disabled={isLoading}
            >
              {isLoading ? "REGISTERING..." : "REGISTER"}
            </button>
            <div className="login-link">
            <p>Already have an account? <a href="/login">Login</a></p>
           </div>
          </form>

        </div>

        <div className="register-img">
          <img src={clouds} alt="Image" />
        </div>
      </div>
    </div>
    <Footer />
    </div>
  );
};

export default Register;