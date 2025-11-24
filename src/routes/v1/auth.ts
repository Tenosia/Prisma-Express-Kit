import express from 'express';

import { register, verifyOTP, confirmPassword, login, refreshToken } from '../../controllers/authController';
import { validatePhone } from '../../middlewares/check';

const router = express.Router();

router.post('/register', validatePhone, register);
router.post('/verify-otp', verifyOTP);
router.post('/confirm-password', confirmPassword);
router.post('/login', validatePhone, login);
router.post('/refresh-token', refreshToken);

export default router;