import { Request, Response } from 'express';
import User from '../models/User';
import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// In a real production app, configure this properly with env vars
const transporter = nodemailer.createTransport({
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

export const sendOTP = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email } = req.body;

    if (!email || (!email.endsWith('.edu') && !email.includes('.edu.'))) {
      res.status(400).json({ error: 'Valid university email (.edu) required' });
      return;
    }

    const otp = generateOTP();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    // Find or create user to store OTP
    let user = await User.findOne({ email });

    if (!user) {
      user = new User({ email });
    }

    user.otp_secret = otp;
    user.otp_expires = otpExpires;
    await user.save();

    // Send email
    // Note: In development without real SMTP credentials, this might fail or need ethereal.email
    if (process.env.NODE_ENV === 'development' && !process.env.SMTP_HOST) {
        console.log(`[DEV ONLY] OTP for ${email}: ${otp}`);
        res.status(200).json({ message: 'OTP sent (check server logs for dev)', dev_otp: otp });
        return;
    }

    await transporter.sendMail({
      from: '"UniVital" <noreply@univital.edu>',
      to: email,
      subject: 'Your UniVital Login OTP',
      text: `Your One-Time Password is: ${otp}. It expires in 10 minutes.`,
      html: `<b>Your One-Time Password is: ${otp}</b><br>It expires in 10 minutes.`
    });

    res.status(200).json({ message: 'OTP sent successfully' });
  } catch (error) {
    console.error('Send OTP Error:', error);
    res.status(500).json({ error: 'Failed to send OTP' });
  }
};

export const verifyOTP = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      res.status(400).json({ error: 'Email and OTP are required' });
      return;
    }

    const user = await User.findOne({ email }).select('+otp_secret +otp_expires');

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
    await user.save();

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, email: user.email },
      process.env.JWT_SECRET || 'fallback_secret_do_not_use_in_prod',
      { expiresIn: '30d' }
    );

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
  } catch (error) {
    console.error('Verify OTP Error:', error);
    res.status(500).json({ error: 'Failed to verify OTP' });
  }
};

export const getMe = async (req: Request, res: Response): Promise<void> => {
  try {
    // Note: Auth middleware will attach user to req
    // For now assuming req.user or extracting from token logic in middleware
    // Implementation pending middleware
    res.status(501).json({ message: 'Not implemented yet' });
  } catch (error) {
    res.status(500).json({ error: 'Server error' });
  }
};
