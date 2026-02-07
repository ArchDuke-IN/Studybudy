"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMe = exports.verifyOTP = exports.sendOTP = void 0;
const User_1 = __importDefault(require("../models/User"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};
// In a real production app, configure this properly with env vars
const transporter = nodemailer_1.default.createTransport({
    // Using a mock service or simple console log for dev if no real SMTP provided
    // For now we'll assume standard SMTP or fallback to console
    host: process.env.SMTP_HOST || 'smtp.ethereal.email',
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER || 'test',
        pass: process.env.SMTP_PASS || 'test'
    }
});
const sendOTP = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email } = req.body;
        if (!email || (!email.endsWith('.edu') && !email.includes('.edu.'))) {
            res.status(400).json({ error: 'Valid university email (.edu) required' });
            return;
        }
        const otp = generateOTP();
        const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
        // Find or create user to store OTP
        let user = yield User_1.default.findOne({ email });
        if (!user) {
            user = new User_1.default({ email });
        }
        user.otp_secret = otp;
        user.otp_expires = otpExpires;
        yield user.save();
        // Send email
        // Note: In development without real SMTP credentials, this might fail or need ethereal.email
        if (process.env.NODE_ENV === 'development' && !process.env.SMTP_HOST) {
            console.log(`[DEV ONLY] OTP for ${email}: ${otp}`);
            res.status(200).json({ message: 'OTP sent (check server logs for dev)', dev_otp: otp });
            return;
        }
        yield transporter.sendMail({
            from: '"UniVital" <noreply@univital.edu>',
            to: email,
            subject: 'Your UniVital Login OTP',
            text: `Your One-Time Password is: ${otp}. It expires in 10 minutes.`,
            html: `<b>Your One-Time Password is: ${otp}</b><br>It expires in 10 minutes.`
        });
        res.status(200).json({ message: 'OTP sent successfully' });
    }
    catch (error) {
        console.error('Send OTP Error:', error);
        res.status(500).json({ error: 'Failed to send OTP' });
    }
});
exports.sendOTP = sendOTP;
const verifyOTP = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, otp } = req.body;
        if (!email || !otp) {
            res.status(400).json({ error: 'Email and OTP are required' });
            return;
        }
        const user = yield User_1.default.findOne({ email }).select('+otp_secret +otp_expires');
        if (!user || !user.otp_secret || !user.otp_expires) {
            res.status(400).json({ error: 'Invalid request' });
            return;
        }
        if (new Date() > user.otp_expires) {
            res.status(400).json({ error: 'OTP expired' });
            return;
        }
        if (otp !== user.otp_secret) {
            res.status(400).json({ error: 'Invalid OTP' });
            return;
        }
        // Clear OTP
        user.otp_secret = undefined;
        user.otp_expires = undefined;
        yield user.save();
        // Generate JWT
        const token = jsonwebtoken_1.default.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET || 'fallback_secret_do_not_use_in_prod', { expiresIn: '30d' });
        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                email: user.email,
                profile: user.profile,
                wallet_balance: user.wallet_balance
            }
        });
    }
    catch (error) {
        console.error('Verify OTP Error:', error);
        res.status(500).json({ error: 'Failed to verify OTP' });
    }
});
exports.verifyOTP = verifyOTP;
const getMe = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Note: Auth middleware will attach user to req
        // For now assuming req.user or extracting from token logic in middleware
        // Implementation pending middleware
        res.status(501).json({ message: 'Not implemented yet' });
    }
    catch (error) {
        res.status(500).json({ error: 'Server error' });
    }
});
exports.getMe = getMe;
