import { Router } from 'express';
import { sendOTP, verifyOTP, getMe } from '../controllers/authController';

const router = Router();

router.post('/otp/send', sendOTP);
router.post('/otp/verify', verifyOTP);
router.get('/me', getMe); // Will add auth middleware later

export default router;
