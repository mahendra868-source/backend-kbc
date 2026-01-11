import jwt from "jsonwebtoken";
import Admin from "../models/admin.model.js";
import SalesOfficer from "../models/salesOfficer.model.js";

export const allowAdminOrSalesOfficer = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Not authorized"
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const admin = await Admin.findById(decoded.id);
    if (admin) {
      req.user = admin;
      req.userType = 'admin';
      return next();
    }

    const salesOfficer = await SalesOfficer.findById(decoded.id);
    if (salesOfficer) {
      if (!salesOfficer.isActive) {
        return res.status(403).json({
          success: false,
          message: "Your account has been blocked. Please contact administrator."
        });
      }
      req.user = salesOfficer;
      req.userType = 'salesOfficer';
      return next();
    }

    return res.status(401).json({
      success: false,
      message: "User not found"
    });
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid token"
    });
  }
};
