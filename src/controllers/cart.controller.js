import mongoose from "mongoose";
import Cart from "../models/cart.model.js";
import Product from "../models/products.model.js";
 
const recalculateCart = (cart) => {
  cart.totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  cart.totalPrice = cart.items.reduce((sum, item) => sum + item.subTotal, 0);
};

export const addToCart = async (req, res) => {
  try {
    const { farmerId, productId, quantity = 1 } = req.body;

    if (!mongoose.Types.ObjectId.isValid(farmerId) || !mongoose.Types.ObjectId.isValid(productId)) {
      return res.status(400).json({ success: false, message: "Invalid IDs" });
    }

    const product = await Product.findById(productId);
    
    if (!product || !product.isActive) {
      return res.status(404).json({ success: false, message: "Product not available" });
    }

    const currentPrice = product.pricing?.displayPriceWithGst;

    if (!currentPrice) {
      return res.status(400).json({ 
        success: false, 
        message: "Product price information is missing." 
      });
    }

    let cart = await Cart.findOne({ farmerId });
    if (!cart) {
      cart = new Cart({ farmerId, items: [] });
    }

    const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);

    if (itemIndex > -1) {
      cart.items[itemIndex].quantity += quantity;
      cart.items[itemIndex].unitPrice = currentPrice; // Update to current live price
      cart.items[itemIndex].subTotal = cart.items[itemIndex].quantity * currentPrice;
    } else {
      cart.items.push({
        productId,
        quantity,
        unitPrice: currentPrice,
        subTotal: quantity * currentPrice
      });
    }

    recalculateCart(cart);
    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart updated successfully",
      data: cart
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getCartByFarmer = async (req, res) => {
  try {
    const { farmerId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(farmerId)) {
      return res.status(400).json({ success: false, message: "Invalid farmerId" });
    }

    const cart = await Cart.findOne({ farmerId }).populate({
      path: "items.productId",
      select: "productName productImages pricing.displayPriceWithGst productCategory"
    });

    if (!cart) {
      return res.status(200).json({
        success: true,
        data: { items: [], totalItems: 0, totalPrice: 0 }
      });
    }

    return res.status(200).json({
      success: true,
      data: cart
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCartQuantity = async (req, res) => {
  try {
    const { farmerId, productId, quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({ success: false, message: "Invalid quantity" });
    }

    const cart = await Cart.findOne({ farmerId });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    const itemIndex = cart.items.findIndex(item => item.productId.toString() === productId);
    if (itemIndex === -1) return res.status(404).json({ success: false, message: "Item not in cart" });

    cart.items[itemIndex].quantity = quantity;
    cart.items[itemIndex].subTotal = quantity * cart.items[itemIndex].unitPrice;

    recalculateCart(cart);
    await cart.save();

    return res.status(200).json({ success: true, message: "Cart updated", data: cart });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const removeCartItem = async (req, res) => {
  try {
    const { farmerId, productId } = req.body;

    const cart = await Cart.findOne({ farmerId });
    if (!cart) return res.status(404).json({ success: false, message: "Cart not found" });

    cart.items = cart.items.filter(item => item.productId.toString() !== productId);

    recalculateCart(cart);
    await cart.save();

    return res.status(200).json({ success: true, message: "Item removed", data: cart });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


export const clearCart = async (req, res) => {
  try {
    const { farmerId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(farmerId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid farmerId"
      });
    }

    const cart = await Cart.findOne({ farmerId });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: "Cart not found"
      });
    }

    cart.items = [];
    cart.totalItems = 0;
    cart.totalPrice = 0;

    await cart.save();

    return res.status(200).json({
      success: true,
      message: "Cart cleared successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
