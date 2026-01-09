import subCategoriesModel from "../models/subCategories.model.js";
import cloudinary from "../config/cloudinary.js";

/**
 * CREATE SUB CATEGORY
 */
export const createSubCategories = async (req, res) => {
  try {
    const { subCategorie, categorie } = req.body;

    if (!subCategorie || !categorie) {
      return res.status(400).json({
        success: false,
        message: "subCategorie and categorie are required"
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required"
      });
    }

    // Upload to cloudinary
    const uploadResult = await cloudinary.uploader.upload(req.file.path, {
      folder: "subcategories"
    });

    const subCategory = await subCategoriesModel.create({
      subCategorie,
      categorie,
      image: {
        url: uploadResult.secure_url,
        public_id: uploadResult.public_id
      }
    });

    return res.status(201).json({
      success: true,
      message: "SubCategory created successfully",
      data: subCategory
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * GET ALL SUB CATEGORIES
 */
export const getAllSubCategories = async (req, res) => {
  try {
    const subCategories = await subCategoriesModel.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "All subcategories fetched",
      data: subCategories
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/**
 * DELETE SUB CATEGORY + IMAGE
 */
export const deleteSubCategories = async (req, res) => {
  try {
    const { id } = req.params;

    const subCategory = await subCategoriesModel.findById(id);
    if (!subCategory) {
      return res.status(404).json({
        success: false,
        message: "SubCategory not found"
      });
    }

    // Delete image from cloudinary
    if (subCategory.image?.public_id) {
      await cloudinary.uploader.destroy(subCategory.image.public_id);
    }

    await subCategoriesModel.findByIdAndDelete(id);

    return res.status(200).json({
      success: true,
      message: "SubCategory deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
