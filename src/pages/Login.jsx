
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  sendLoginOtp,
  verifyLoginOtp,
} from "../services/authService";

import "../styles/Auth.css";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileNumber, setMobileNumber] = useState(
    location.state?.mobileNumber || ""
  );

  const [otp, setOtp] = useState("");
  const [reqId, setReqId] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Send OTP
  const handleSendOtp = async () => {
    if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
      setMessage("Enter valid mobile number");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await sendLoginOtp(mobileNumber);

      console.log("Send OTP Response:", response);

      // Extract Request ID from backend response
      const requestId = response.data.message;

      if (!requestId) {
        throw new Error("Request ID not received from backend");
      }

      // Store Request ID in React state
      setReqId(requestId);

      console.log("Request ID:", requestId);

      setOtpSent(true);
      setMessage("OTP sent successfully");

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    if (!/^\d{4}$/.test(otp)) {
      setMessage("Enter valid 4-digit OTP");
      return;
    }

    if (!reqId) {
      setMessage("Request ID missing. Please send OTP again.");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const response = await verifyLoginOtp(
        mobileNumber,
        otp,
        reqId
      );

      console.log("Verify OTP Response:", response);

      if (!response.token) {
        throw new Error("JWT token not received");
      }

      // Store JWT token
      localStorage.setItem("authToken", response.token);

      // Navigate to Home after successful login
      navigate("/home", { replace: true });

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

        <h1>Welcome Back 👋</h1>

        <p className="auth-subtitle">
          Login to your account
        </p>

        <form onSubmit={handleVerifyOtp}>

          {/* Mobile Number */}
          <label>Mobile Number</label>

          <div className="mobile-box">
            <span>+91</span>

            <input
              type="tel"
              placeholder="Enter your mobile number"
              value={mobileNumber}
              maxLength={10}
              disabled={otpSent}
              onChange={(e) =>
                setMobileNumber(
                  e.target.value.replace(/\D/g, "")
                )
              }
              required
            />
          </div>

          {/* Send OTP */}
          {!otpSent && (
            <button
              type="button"
              className="auth-button"
              onClick={handleSendOtp}
              disabled={loading}
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          )}

          {/* OTP Verification */}
          {otpSent && (
            <>
              <label>Enter OTP</label>

              <input
                type="text"
                placeholder="Enter 4-digit OTP"
                value={otp}
                maxLength={4}
                onChange={(e) =>
                  setOtp(
                    e.target.value.replace(/\D/g, "")
                  )
                }
                required
              />

              <button
                type="submit"
                className="auth-button"
                disabled={loading}
              >
                {loading ? "Verifying..." : "Verify & Login"}
              </button>

              {/* Resend OTP */}
              <button
                type="button"
                className="otp-button"
                onClick={handleSendOtp}
                disabled={loading}
              >
                {loading ? "Sending..." : "Resend OTP"}
              </button>
            </>
          )}

        </form>

        {/* Success or Error Message */}
        {message && (
          <p className="auth-message">
            {message}
          </p>
        )}

        {/* Register Link */}
        <p className="auth-switch">
          Don't have an account?
          <Link to="/register"> Sign Up</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;

