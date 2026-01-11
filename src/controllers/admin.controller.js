import Admin from "../models/admin.model.js";
import { hashPassword, comparePassword } from "../utils/password.js";
import { generateToken } from "../utils/token.js";
import { sendEmail } from "../utils/sendEmail.js";

export const loginAdmin = async (req, res) => {
  try {
    const { mailId, password } = req.body;

    if (!mailId || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required"
      });
    }

    const admin = await Admin
      .findOne({ mailId, isActive: true })
      .select("+password");

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    const isMatch = await comparePassword(password, admin.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    return res.status(200).json({
      success: true,
      token: generateToken({ id: admin._id }),
      data: admin
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getProfile = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      data: req.user
    });
  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { mailId } = req.body;

    const admin = await Admin.findOne({ mailId });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Email not registered"
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    admin.resetOtp = otp;
    admin.resetOtpExpire = Date.now() + 10 * 60 * 1000;
    await admin.save();

    await sendEmail({
      to: mailId,
      subject: "Password Reset OTP",
      text: `Your OTP is ${otp}. Valid for 10 minutes.`
    });

    return res.status(200).json({
      success: true,
      message: "OTP sent to email"
    });

  } catch (error) {
    return res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { mailId, otp, newPassword } = req.body;

    const admin = await Admin.findOne({
      mailId,
      resetOtp: otp,
      resetOtpExpire: { $gt: Date.now() }
    });

    if (!admin) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP"
      });
    }

    admin.password = await hashPassword(newPassword);
    admin.resetOtp = undefined;
    admin.resetOtpExpire = undefined;

    await admin.save();

    return res.status(200).json({
      success: true,
      message: "Password reset successful"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
