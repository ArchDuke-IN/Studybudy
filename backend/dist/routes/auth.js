"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const authController_1 = require("../controllers/authController");
const router = (0, express_1.Router)();
router.post('/otp/send', authController_1.sendOTP);
router.post('/otp/verify', authController_1.verifyOTP);
router.get('/me', authController_1.getMe); // Will add auth middleware later
exports.default = router;
