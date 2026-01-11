import SalesOfficer from "../models/salesOfficer.model.js";
import { hashPassword, comparePassword } from "../utils/password.js";
import { generateToken } from "../utils/token.js";
import { sendEmail } from "../utils/sendEmail.js";
import salesOfficerModel from "../models/salesOfficer.model.js";

export const registerSalesOfficer = async (req, res) => {
  try {
    console.log("📝 Registration Request Received");
    console.log("Body:", req.body);
    console.log("File:", req.file);

    if (req.file) {
      req.body.image = {
        url: req.file.path,
        public_id: req.file.filename,
      };
    }

    const mailId = req.body?.mailId;
    const mobileNo = req.body?.mobileNo;

    console.log("Extracted - Email:", mailId, "Mobile:", mobileNo);

    if (!mailId || !mobileNo) {
      console.log("❌ Validation Failed: Missing mailId or mobileNo");
      return res.status(400).json({
        success: false,
        message: "mailId and mobileNo are required"
      });
    }

    const exists = await SalesOfficer.findOne({
      $or: [{ mailId }, { mobileNo }]
    });

    if (exists) {
      console.log("❌ Duplicate Found:", exists._id);
      return res.status(409).json({
        success: false,
        message: "Sales Officer already exists"
      });
    }

    const defaultPassword = "123456";
    const hashedPassword = await hashPassword(defaultPassword);

    console.log("Creating officer with data:", { ...req.body, password: "***" });

    const officer = await SalesOfficer.create({
      ...req.body,
      password: hashedPassword
    });

    console.log("✅ Officer Created:", officer._id);

    return res.status(201).json({
      success: true,
      message: "Sales Officer registered successfully",
      token: generateToken({ id: officer._id }),
      data: officer
    });

  } catch (error) {
    console.error("❌ Registration Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getAllSalesOfficer = async (req, res) => {
  console.log("dataa");

  try {
    const data = await salesOfficerModel.find();
    res.status(201).json({
      success: true,
      response: data
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
}

export const loginSalesOfficer = async (req, res) => {
  try {
    const { mailId, password, designation } = req.body;

    if (!mailId || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password required"
      });
    }

    const officer = await SalesOfficer
      .findOne({ mailId })
      .select("+password");

    if (!officer || officer.designation != designation) {
      return res.status(404).json({
        success: false,
        message: "Account not found"
      });
    }

    if (!officer.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked. Please contact administrator."
      });
    }

    const isMatch = await comparePassword(password, officer.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    return res.status(200).json({
      success: true,
      token: generateToken({ id: officer._id }),
      data: officer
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
    return res.status(500).json({ success: false, message: error.message });
  }
};


export const updateSalesOfficer = async (req, res) => {
  try {
    const { mobileNo, password } = req.body;

    if (!mobileNo || !password) {
      return res.status(400).json({
        success: false,
        message: "Mobile number and password required for update"
      });
    }

    const officer = await SalesOfficer
      .findOne({ mobileNo })
      .select("+password");

    if (!officer) {
      return res.status(404).json({
        success: false,
        message: "Sales Officer not found"
      });
    }

    const isMatch = await comparePassword(password, officer.password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid password"
      });
    }

    delete req.body.password;

    const updatedOfficer = await SalesOfficer.findByIdAndUpdate(
      officer._id,
      req.body,
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      data: updatedOfficer
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const deleteSalesOfficer = async (req, res) => {
  try {
    await SalesOfficer.findByIdAndDelete(req.user._id);

    return res.status(200).json({
      success: true,
      message: "Account deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


export const forgotPassword = async (req, res) => {
  try {
    const { mailId } = req.body;

    const officer = await SalesOfficer.findOne({ mailId });

    if (!officer) {
      return res.status(404).json({
        success: false,
        message: "Email not registered"
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    officer.resetOtp = otp;
    officer.resetOtpExpire = Date.now() + 10 * 60 * 1000;
    await officer.save();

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
    return res.status(500).json({ success: false, message: error.message });
  }
};


export const resetPassword = async (req, res) => {
  try {
    const { mailId, otp, newPassword } = req.body;

    const officer = await SalesOfficer.findOne({
      mailId,
      resetOtp: otp,
      resetOtpExpire: { $gt: Date.now() }
    });

    if (!officer) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired OTP"
      });
    }

    officer.password = await hashPassword(newPassword);
    officer.resetOtp = undefined;
    officer.resetOtpExpire = undefined;

    await officer.save();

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
