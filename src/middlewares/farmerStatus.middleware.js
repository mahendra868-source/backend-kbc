import farmerModel from "../models/farmer.model.js";

export const checkFarmerStatus = async (req, res, next) => {
  try {
    const farmerId = req.params.id || req.body.farmerId || req.query.farmerId;
    
    if (farmerId) {
      const farmer = await farmerModel.findById(farmerId);
      
      if (farmer && farmer.status === "Block") {
        return res.status(403).json({
          success: false,
          message: "This farmer account has been blocked. Please contact administrator."
        });
      }
    }
    
    next();
  } catch (error) {
    next();
  }
};
