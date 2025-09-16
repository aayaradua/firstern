import express from 'express';
import checkRole from '../middlewares/checkRole.js';
import { registerLimiter, loginLimiter, forgotPasswordLimiter, resetPasswordLimiter, resendVerificationLimiter} from '../middlewares/rateLimit.js';    
import { registerValidation, loginValidation, forgotPasswordValidation, resetPasswordValidation, updateProfileValidation, verifyEmailValidation, resendVerificationEmailValidation } from '../validation/authValidation.js';
import { registerUser, loginUser, logoutUser, forgotPassword, resetPassword, verifyEmail, refreshTokenHandler, resendVerificationEmail, getUserProfile, updateUserProfile } from '../controllers/authControllers.js';
import verifyToken from '../middlewares/userAuth.js';

const router = express.Router();

router.post('/register', registerLimiter, registerValidation, registerLimiter, registerUser);
router.post('/login', loginLimiter, loginValidation, loginLimiter, loginUser);
router.post('/logout', logoutUser);
router.get('/me', verifyToken, getUserProfile);
router.put('/profile', verifyToken, checkRole('user'), updateProfileValidation, updateUserProfile);
router.post('/refresh-token', refreshTokenHandler);
router.post('/forgot-password', forgotPasswordLimiter, forgotPasswordValidation, forgotPasswordLimiter, forgotPassword);
router.post('/reset-password/:token', resetPasswordLimiter, resetPasswordValidation, resetPasswordLimiter, resetPassword);
router.get('/verify-email/:verificationToken', verifyEmailValidation, verifyEmail);
router.post('/resend-verification', resendVerificationLimiter, resendVerificationEmailValidation, resendVerificationLimiter, resendVerificationEmail);

export default router;
