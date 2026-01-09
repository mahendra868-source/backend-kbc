import farmerModel from "../models/farmer.model.js";
import mongoose from "mongoose";

export const createFarmer = async (req, res) => {
  try {
    if (req.file) {
      req.body.profileImage = {
        url: req.file.path,
        public_id: req.file.filename,
      };
    }

    if (req.body.address && typeof req.body.address === "string") {
      req.body.address = JSON.parse(req.body.address);
    }

    const farmer = await farmerModel.create({
      ...req.body,
      referenceId: req.user.id,     // 🔥 sales officer id
      reference: req.user.name,     // 🔥 sales officer name
    });

    return res.status(201).json({
      success: true,
      message: "Farmer created successfully",
      data: farmer,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const getMyFarmers = async (req, res) => {
  try {
    const farmers = await farmerModel.find({
      referenceId: req.user.id,   // 🔥 KEY LINE
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: farmers.length,
      data: farmers,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch farmers",
    });
  }
};




export const getAllFarmers = async (req, res) => {
  try {
    const farmers = await farmerModel.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: farmers.length,
      data: farmers,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch farmers",
    });
  }
};



export const getFarmerById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid farmer ID",
      });
    }

    const farmer = await farmerModel.findById(id);

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: farmer,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch farmer",
    });
  }
};

export const updateFarmer = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid farmer ID",
      });
    }

    if (req.file) {
      const existingFarmer = await farmerModel.findById(id);

      if (existingFarmer && existingFarmer.profileImage && existingFarmer.profileImage.public_id) {
        try {
          await cloudinary.uploader.destroy(existingFarmer.profileImage.public_id);
        } catch (err) {
          console.log("Failed to delete old image:", err);
        }
      }

      req.body.profileImage = {
        url: req.file.path,
        public_id: req.file.filename
      };
    }

    const farmer = await farmerModel.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Farmer updated successfully",
      data: farmer,
    });

  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: "Invalid update data",
        errors: Object.values(error.errors).map(e => e.message),
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Duplicate value not allowed",
        field: Object.keys(error.keyValue),
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};


export const deleteFarmer = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid farmer ID",
      });
    }

    const farmer = await farmerModel.findByIdAndDelete(id);

    if (farmer.profileImage && farmer.profileImage.public_id) {
      try {
        await cloudinary.uploader.destroy(farmer.profileImage.public_id);
      } catch (err) {
        console.log("Failed to delete image from cloud:", err);
      }
    }

    if (!farmer) {
      return res.status(404).json({
        success: false,
        message: "Farmer not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Farmer deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
