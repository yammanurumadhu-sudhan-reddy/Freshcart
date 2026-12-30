
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";
import "../styles/Auth.css";

function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
      setMessage("Enter valid mobile number");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must contain 8 characters");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      await registerUser({
        name,
        mobileNumber,
        password,
      });

      navigate("/login", {
        state: { mobileNumber },
      });

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-logo">🛒</div>

        <h1>Create Account</h1>

        <p className="auth-subtitle">
          Sign up to get started
        </p>

        <form onSubmit={handleRegister}>

          <label>Mobile Number</label>
          <div className="mobile-box">
            <span>+91</span>
            <input
              type="tel"
              placeholder="Enter mobile number"
              value={mobileNumber}
              maxLength={10}
              onChange={(e) =>
                setMobileNumber(
                  e.target.value.replace(/\D/g, "")
                )
              }
              required
            />
          </div>

          <label>Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Password</label>
          <div className="password-box">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autocomplete="new-password"
            />

            <span
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>

        </form>

        {message && (
          <p className="auth-message">{message}</p>
        )}

        <p className="auth-switch">
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

      </div>
    </div>
  );
}

export default Register;

