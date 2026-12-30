
import api from "./service.js";
import { API_ENDPOINTS } from "../config/apiConfig.js";

// Register User
export const registerUser = async (userData) => {
  try {
    const response = await api.post(
      API_ENDPOINTS.REGISTER,
      userData
    );

    console.log("Register Response:", response.data);

    return response.data;
  } catch (error) {
    console.error("Register Error:", error.response?.data);

    throw new Error(
      error.response?.data?.message || "Registration failed",
      { cause: error }
    );
  }
};

// Send Login OTP
export const sendLoginOtp = async (mobileNumber) => {
  try {
    const payload = {
      mobileNumber,
    };

    console.log("Send OTP Payload:", payload);

    const response = await api.post(
      API_ENDPOINTS.SEND_LOGIN_OTP,
      payload
    );

    console.log("Send OTP Response:", response.data);

    return response.data;
  } catch (error) {
    console.error("Send OTP Error:", error.response?.data);

    throw new Error(
      error.response?.data?.message || "OTP sending failed",
      { cause: error }
    );
  }
};

// Verify Login OTP
export const verifyLoginOtp = async (
  mobileNumber,
  otp,
  reqId
) => {
  try {
    const payload = {
      mobileNumber,
      otp,
      reqId,
    };

    console.log("Verify OTP Payload:", payload);

    const response = await api.post(
      API_ENDPOINTS.VERIFY_LOGIN_OTP,
      payload
    );

    console.log("Verify OTP Result:", response.data);

    return response.data;
  } catch (error) {
    console.error("Verify OTP Error:", error.response?.data);

    throw new Error(
      error.response?.data?.message || "OTP verification failed",
      { cause: error }
    );
  }
};
