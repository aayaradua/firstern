import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import crypto from 'crypto';
import {sendEmail} from '../utils/sendEmail.js';  
import ApiError from '../utils/ApiError.js';
import { logger } from '../utils/logger.js';
import { validationResult } from 'express-validator';
import { Token } from '../models/token.js';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';    


const privateKey = fs.readFileSync(path.join("keys", "private.key"), 'utf8');
const publicKey = fs.readFileSync(path.join("keys", "public.key"), 'utf8');

export const registerUser = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error("Register validation failed.");
    return res.status(400).json({
      success: false,
      errors: errors.array().map((err) => ({
        message: err.msg,
        field: err.param,
      })),
    });
  }

  const {
    fullName,
    email,
    password,
    interests,
    location,
    educationLevel,
    techTrack,
    country,
    graduationYear,
  } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    logger.info("Email already in use");
    throw new ApiError(409, "Email already in use", "EMAIL_IN_USE");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const verificationToken = crypto.randomBytes(32).toString("hex");
  const hashedVerificationToken = crypto
    .createHash("sha256")
    .update(verificationToken)
    .digest("hex");

  const user = new User({
    fullName,
    email,
    password: hashedPassword,
    interests: interests || [],
    location: location || "",
    educationLevel,
    techTrack,
    country,
    graduationYear,
    verificationToken: hashedVerificationToken,
    isVerified: false,
    role: "user",
  });

  await user.save();

  const verificationUrl = `http://localhost:5173/verify-email/${verificationToken}`;
  const message = `
    <h1>Email Verification</h1>
    <p>Please verify your email by clicking the link below:</p>
    <a href="${verificationUrl}">Verify Email</a>
  `;

  try {
    await sendEmail({
      to: user.email,
      subject: "Email Verification",
      html: message,
    });
    logger.info(`Verification email sent to ${user.email}`);
  } catch (error) {
    await User.findByIdAndDelete(user._id);
    logger.error({
        message: "Email sending failed",
        email: user.email,
        error: error.message,  
        stack: error.stack,
        code: error.code || "EMAIL_ERROR",
    }
    );
    throw new ApiError(500, "Email sending failed", "EMAIL_ERROR");
  }

  logger.info("User registered successfully");
  res.status(201).json({
    success: true,
    message:
      "User registered successfully. Please check your email to verify your account.",
  });
});


export const loginUser = asyncHandler(async (req, res) => { 
    const errors = validationResult(req); 
    if (!errors.isEmpty()) {   
        logger.error('Login validation failed');   
        return res.status(400).json({   
            success: false,
            errors: errors.array().map(err => ({ message: err.msg, field: err.param }))
        });
    }
    const { email, password, fingerprint } = req.body;
    const user = await User.findOne({ email }).select('+password +isVerified');
    if (!user) {
        logger.error('Email does not exist')
        throw new ApiError(401, 'Invalid email or password', 'INVALID_CREDENTIALS');
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        logger.error('Password is not valid');  
        throw new ApiError(401, 'Invalid email or password', 'INVALID_CREDENTIALS');
    }   
    if (!user.isVerified) {
        logger.error('Email is not verified');  
        throw new ApiError(403, 'Email not verified. Please verify your email before logging in.', 'EMAIL_NOT_VERIFIED');
    } 

    const jti = uuidv4();
    const sessionId = uuidv4();

    const accessToken = jwt.sign(
        { userId: user._id, role: user.role }, privateKey, {
            algorithm: 'RS256', expiresIn: '15m'
        }
    );
    const refreshToken = jwt.sign(
        { userId: user._id, role: user.role, jti, sessionId }, privateKey,
        { expiresIn: '7d', algorithm: 'RS256' } 
    );
    const hashedrefreshToken = crypto.createHash('sha256').update(refreshToken).digest('hex');
    await Token.create({
        userId: user._id,
        token: hashedrefreshToken,  
        jti,
        fingerprint,
        sessionId,
        userAgent: req.headers['user-agent'],
        ip: req.ip, 
        isUsed: false,
        expiresAt: Date.now() + 7*24*60*60*1000, 
        updatedAt: Date.now()
    }); 
    res.cookie('accessToken', accessToken, {
        httpOnly: true, 
        secure: process.env.NODE_ENV === 'production', 
        sameSite: 'Strict', 
        maxAge: 15 * 60 * 1000 
    }); 

    res.cookie('refreshToken', refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production', 
        sameSite: 'Strict',
        maxAge: 7 * 24 * 60 * 60 * 1000 
    });

    res.status(200).json({
        success: true,
        message: 'Login successful',
        user: {
            id: user._id,
            fullName: user.fullName,    
            email: user.email,
            role: user.role,
        }
    });
}
);

export const logoutUser = asyncHandler(async (req, res) => {
    const { accessToken, refreshToken } = req.cookies;
    if (!accessToken && !refreshToken) {
        logger.error('Noaccess and refresh token');  
        throw new ApiError(400, 'No tokens found', 'NO_TOKENS');
    }   
    logger.info('Logout initiated');
    res.clearCookie('accessToken', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',  
        sameSite: 'Strict'
    });
    res.clearCookie('refreshToken', {   
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',  
        sameSite: 'Strict'
    });

    logger.info('Logout successful');  
    res.status(200).json({  
        success: true,
        message: 'Logout successful'
    });
}
);

export const getUserProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user.userId).select('-password -verificationToken -resetPasswordToken -resetPasswordExpires'); 
    if (!user) {
        logger.error('User not found');  
        throw new ApiError(404, 'User not found', 'USER_NOT_FOUND');
    };
    
    logger.info('User is found successfully');  
    res.status(200).json({
        success: true,
        user
    });
    logger.info('User object:', user)
});

export const updateUserProfile = asyncHandler(async (req, res) => {
    const errors = validationResult(req); 
    if (!errors.isEmpty()) {
        logger.error('Update user profile validation failed');  
        return res.status(400).json({
            success: false,
            errors: errors.array().map(err => ({ message: err.msg, field: err.param }))
        });
    }
   const user = await User.findById(req.user.userId);
  if (!user) {
    logger.error("User not found");
    throw new ApiError(404, "User not found", "USER_NOT_FOUND");
  }

  const {
    fullName,
    interests,
    location,
    educationLevel,
    techTrack,
    country,
    graduationYear,
  } = req.body;

  if (fullName) user.fullName = fullName;
  if (interests) user.interests = interests;
  if (location) user.location = location;
  if (educationLevel) user.educationLevel = educationLevel;
  if (techTrack) user.techTrack = techTrack;
  if (country) user.country = country;
  if (graduationYear) user.graduationYear = graduationYear;

  user.updatedAt = Date.now();
  await user.save();

  logger.info("Profile updated successfully");
  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
      interests: user.interests,
      location: user.location,
      educationLevel: user.educationLevel,
      techTrack: user.techTrack,
      country: user.country,
      graduationYear: user.graduationYear,
      isVerified: user.isVerified,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    },
  });
});

export const forgotPassword = asyncHandler(async (req, res) => {
    const errors = validationResult(req); 
    if (!errors.isEmpty()) {
        logger.error('Forget password validation failed');      
        return res.status(400).json({
            success: false,
            errors: errors.array().map(err => ({ message: err.msg, field: err.param }))
        });
    }   
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
        logger.error('User not found');  
        throw new ApiError(404, 'User not found', 'USER_NOT_FOUND');
    }   
    const resetToken = crypto.randomBytes(32).toString('hex');
    const hashedResetToken = crypto.createHash('sha256').update(resetToken).digest('hex');
    user.resetPasswordToken = hashedResetToken;
    user.resetPasswordExpires = Date.now() + 3600000; 
    await user.save();

    const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;
    const message = `
        <h1>Password Reset</h1>     
        <p>You requested a password reset. Click the link below to reset your password:</p>
        <a href="${resetUrl}">Reset Password</a>
        <p>This link will expire in 1 hour.</p>     
        <p>If you did not request this, please ignore this email.</p>
    `;  
    try {   
        await sendEmail({
            to: user.email,     
            subject: 'Password Reset',  
            html: message
        }); 
        logger.info(`Password reset email sent to ${user.email}`);
    } catch (error) {
        user.resetPasswordToken = undefined;
        user.resetPasswordExpires = undefined;      
        await user.save();
        logger.error('Email sending failed');  
        throw new ApiError(500, 'Email sending failed', 'EMAIL_ERROR');
    }
    
    logger.info('Password reset email has been sent');  
    res.status(200).json({
        success: true,
        message: 'Password reset email sent. Please check your email.'
    });
}   
);

export const resetPassword = asyncHandler(async (req, res) => {
    const errors = validationResult(req); 
    if (!errors.isEmpty()) { 
        logger.error('Reset passwoerd validation failed');         
        return res.status(400).json({
            success: false,
            errors: errors.array().map(err => ({ message: err.msg, field: err.param }))
        });
    }
    const { token } = req.params;
    const { newPassword } = req.body;
    logger.info('Token and newPassword received:', { token, newPassword });
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');    
    const user = await User.findOne({
        resetPasswordToken: hashedToken,
        resetPasswordExpires: { $gt: Date.now() } 
    }); 
    if (!user) {
        logger.info('Invalid or Expired token');  
        throw new ApiError(400, 'Invalid or expired token', 'INVALID_OR_EXPIRED_TOKEN');
    }
    user.password = await bcrypt.hash(newPassword, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.status(200).json({
        success: true,      
        message: 'Password has been reset successfully'
    });
}   
);

export const verifyEmail = asyncHandler(async (req, res) => {
    const errors = validationResult(req); 
    if (!errors.isEmpty()) {
        logger.error('Validation failed for verify email')
        return res.status(400).json({   
            success: false,
            errors: errors.array().map(err => ({ message: err.msg, field: err.param }))
        });
    }   
    const { verificationToken } = req.params;
    const hashedVerificationToken = crypto.createHash('sha256').update(verificationToken).digest('hex');
    const user = await User.findOne({ verificationToken: hashedVerificationToken });
    if (!user) {
        logger.error('Invalid or expired token');
        throw new ApiError(400, 'Invalid or expired token', 'INVALID_OR_EXPIRED_TOKEN');
    }   
    user.isVerified = true;
    user.verificationToken = undefined;
    await user.save();
    
    logger.info('Email is verified successfully');  
    res.status(200).json({
        success: true,
        message: 'Email verified successfully'
    });
}   
);


export const refreshTokenHandler = async (req, res, next) => {
  try {
    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken) {
      logger.error("No refresh token cookie sent");
      return next(new ApiError(401, "No refresh token provided", "NO_REFRESH_TOKEN"));
    }
    logger.info("Refresh token received:");

    let decoded;
    try {
      decoded = jwt.verify(refreshToken, publicKey, { algorithms: ["RS256"] });
      logger.info("Refresh token decoded payload");
    } catch (err) {
      if (err.name === "TokenExpiredError") {
        logger.error("Refresh token expired at:", err.expiredAt);
        return next(new ApiError(401, "Refresh token expired", "REFRESH_EXPIRED"));
      }
      logger.error("Invalid refresh token signature or format:", err.message);
      return next(new ApiError(401, "Invalid refresh token", "REFRESH_INVALID"));
    }

    const payload = { userId: decoded.userId, role: decoded.role };
    const newAccessToken = jwt.sign(payload, fs.readFileSync(path.join("keys", "private.key"), "utf8"), {
      algorithm: "RS256",
      expiresIn: "15m",
    });

    logger.info("New access token issued for user:", decoded.userId);

    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    return res.json({ success: true, accessToken: newAccessToken });
  } catch (err) {
    logger.error("Unexpected error in refresh handler:", err.stack);
    return next(new ApiError(500, "Unexpected refresh error", "REFRESH_ERROR"));
  }
};

export const resendVerificationEmail = asyncHandler(async (req, res) => {
    const errors = validationResult(req); 
    if (!errors.isEmpty()) {   
        logger.error('Validation failed for resend verification email');  
        return res.status(400).json({
            success: false,
            errors: errors.array().map(err => ({ message: err.msg, field: err.param }))
        });
    }   
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
        logger.error('User record notfound'); 
        throw new ApiError(404, 'User not found', 'USER_NOT_FOUND');
    }   
    if (user.isVerified) {
        logger.error('Email already verified'); 
        throw new ApiError(400, 'Email already verified', 'EMAIL_ALREADY_VERIFIED');
    }
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const hashedverificationToken = crypto.createHash('sha256').update(verificationToken).digest('hex');
    user.verificationToken = hashedverificationToken;
    await user.save();
    const verificationUrl = `http://localhost:5173/verify-email/${verificationToken}`;
    const message = `
        <h1>Email Verification</h1> 
        <p>Please verify your email by clicking the link below:</p> 
        <a href="${verificationUrl}">Verify Email</a> `;  
    try {       
        await sendEmail({       
            to: user.email,     
            subject: 'Email Verification',  
            html: message
        }); 
        logger.info(`Verification email resent to ${user.email}`);
    }   catch (error) { 
        user.verificationToken = undefined;     
        await user.save();
        logger.error('Email sending failed'); 
        throw new ApiError(500, 'Email sending failed', 'EMAIL_ERROR');
    }   

    logger.info('Verification email resent'); 
    res.status(200).json({  
        success: true,
        message: 'Verification email resent. Please check your email.'
    });
}
);