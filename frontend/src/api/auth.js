import { axiosInstance } from "./axiosInstance";
import { getFingerprint } from "./fingerprint";

// Register user
export const register = async (data) => {
  const res = await axiosInstance.post("auth/register", data);
  return res.data;
};

// Login user
export const login = async ({email, password}) => {
  const fingerprint = await getFingerprint();

  const res = await axiosInstance.post("auth/login", {
    email,
    password,
    fingerprint
  });
  return res.data;
};

// Logout user
export const logoutUser = async () => {
  console.log("Calling logout API...");
  const res = await axiosInstance.post("auth/logout");
  console.log("Logout API response:", res);
  return res.data;
};

// Refresh token
export const refreshToken = async () => {
  const res = await axiosInstance.post("auth/refresh-token");
  return res.data;
};

// Get user profile (protected route)
export const getProfile = async () => {
  const res = await axiosInstance.get("auth/me");
  return res.data ;
};

// Update user profile (protected route)
export const updateProfile = async (data) => {
  const res = await axiosInstance.put("auth/profile", data);
  return res.data;
};

// Forgot password
export const forgotPassword = async (data) => {
  const res = await axiosInstance.post("auth/forgot-password", data);
  return res.data;
};

// Reset password
export const resetPassword = async (token, data) => {
  const res = await axiosInstance.post(`auth/reset-password/${token}`, data);
  return res.data;
};

// Verify email
export const verifyEmail = async (verificationToken) => {
  const res = await axiosInstance.get(`auth/verify-email/${verificationToken}`);
  return res.data;
};


export const resendVerificationEmail = async (email) => {
  const res = await axiosInstance.post("auth/resend-verification", { email });
  return res.data;
};

