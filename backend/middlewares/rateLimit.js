import rateLimit from "express-rate-limit";

const FIVE_MINUTES = 5 * 60 * 1000;
const ONE_HOUR = 60 * 60 * 1000;
const ONE_MINUTE = 60 * 1000;
const FIFTEEN_MINUTES = 15 * 60 * 1000;

const rateLimitHandler = (req, res) => {
  res.status(429).json({
    error: "Too many requests, please try again later."
  });
};

const defaultOptions = {
  standardHeaders: true,
  legacyHeaders: false,
  handler: rateLimitHandler
};

// Register
export const registerLimiter = rateLimit({
  ...defaultOptions,
  windowMs: FIVE_MINUTES,
  max: 10,
  handler: (req, res) => {
    res.status(429).json({
      error: "Too many registration requests. Please wait 5 minutes."
    });
  }
});

export const loginLimiter = rateLimit({
  ...defaultOptions,
  windowMs: ONE_HOUR,
  max: 20, // more realistic than 100 for brute-force protection
  handler: (req, res) => {
    res.status(429).json({
      error: "Too many login attempts. Please wait 1 hour before retrying."
    });
  }
});

//Global API limiter (optional catch-all)
export const globalApiLimiter = rateLimit({
  ...defaultOptions,
  windowMs: ONE_MINUTE,
  max: 100,
  handler: (req, res) => {
    res.status(429).json({
      error: "Too many requests. Please slow down."
    });
  }
});

// Forgot password
export const forgotPasswordLimiter = rateLimit({
  ...defaultOptions,
  windowMs: FIFTEEN_MINUTES,
  max: 5,
  handler: (req, res) => {
    res.status(429).json({
      error: "Too many password reset requests. Please wait 15 minutes."
    });
  }
});

// Reset password
export const resetPasswordLimiter = rateLimit({
  ...defaultOptions,
  windowMs: FIFTEEN_MINUTES,
  max: 5,
  handler: (req, res) => {
    res.status(429).json({
      error: "Too many reset attempts. Please wait 15 minutes."
    });
  }
});

//  Resend verification email
export const resendVerificationLimiter = rateLimit({
  ...defaultOptions,
  windowMs: ONE_HOUR,
  max: 3,
  handler: (req, res) => {
    res.status(429).json({
      error: "Too many verification email requests. Please try again later."
    });
  }
});
