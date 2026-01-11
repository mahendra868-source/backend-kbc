import mongoose from "mongoose";
import Cart from "../models/cart.model.js";
import Order from "../models/order.model.js";
import Farmer from "../models/farmer.model.js";
import { generateOrderId } from "../utils/genrateOrderId.js";
import { response } from "express";

export const createOrder = async (req, res) => {
  try {
    const {
      farmerId,
      selectedProductIds,
      paymentMethod,
      utrId,
      paymentProof,
      salesOfficerId,
      location,
      paidAmount
    } = req.body;

    if (!mongoose.Types.ObjectId.isValid(farmerId)) {
      return res.status(400).json({ success: false, message: "Invalid farmerId" });
    }

    if (!Array.isArray(selectedProductIds) || selectedProductIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No products selected for order"
      });
    }

    const cart = await Cart.findOne({ farmerId });

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty"
      });
    }

    // ✅ Filter selected items from cart
    const selectedItems = cart.items.filter(item =>
      selectedProductIds.includes(item.productId.toString())
    );

    if (selectedItems.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Selected items not found in cart"
      });
    }

    // ✅ Calculate totals
    const totalItems = selectedItems.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    const totalPrice = selectedItems.reduce(
      (sum, item) => sum + item.subTotal,
      0
    );

    const farmer = await Farmer.findById(farmerId);
    
    let locationString = location;
    if (!locationString && farmer?.address) {
      const parts = [
        farmer.address.village || farmer.address.city,
        farmer.address.tehsil,
        farmer.address.district,
        farmer.address.state
      ].filter(Boolean);
      locationString = parts.length > 0 ? parts.join(', ') : 'Unknown Location';
    }
    if (!locationString) {
      locationString = 'Unknown Location';
    }

    // ✅ Create order
    const order = new Order({
      orderId: generateOrderId(),
      farmerId,
      salesOfficerId: salesOfficerId || null,
      items: selectedItems,
      totalItems,
      totalPrice,
      paidAmount: paidAmount || 0,
      paymentMethod,
      utrId: paymentMethod === "online" ? utrId : null,
      paymentProof: paymentMethod === "online" ? paymentProof : null,
      location: locationString
    });

    await order.save();

    // ✅ Remove only ordered items from cart
    cart.items = cart.items.filter(
      item => !selectedProductIds.includes(item.productId.toString())
    );

    // Recalculate remaining cart totals
    cart.totalItems = cart.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    cart.totalPrice = cart.items.reduce(
      (sum, item) => sum + item.subTotal,
      0
    );

    await cart.save();

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      orderId: order.orderId,
      data: order
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const getOrderByOrderId = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({ orderId })
      .populate("farmerId", "farmerName mobileNumber")
      .populate("items.productId", "productName productImages");
 
    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    return res.status(200).json({
      success: true,
      data: order
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllOrders = async (req, res) => {
  try {
    const data = await Order.find()
      .populate('farmerId', 'farmerName mobileNumber address referenceId reference')
      .populate('salesOfficerId', 'name mobile designation')
      .populate('items.productId', 'productName productImages')
      .select('orderId farmerId salesOfficerId items totalItems totalPrice paidAmount paymentMethod utrId paymentProof location orderStatus createdAt updatedAt')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      message: "Getting all orders",
      response: data
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    })
  }
}


export const getOrdersByFarmer = async (req, res) => {
  try {
    const { farmerId } = req.params;

    const orders = await Order.find({ farmerId })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });

  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};


export const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const allowedStatus = ["placed", "confirmed", "delivered", "cancelled"];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid order status"
      });
    }

    const order = await Order.findOne({ orderId });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    // ❌ Do not allow update after delivery
    if (order.orderStatus === "delivered") {
      return res.status(400).json({
        success: false,
        message: "Delivered order cannot be updated"
      });
    }

    order.orderStatus = status;
    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully",
      data: order
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const addPaymentToOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid payment amount"
      });
    }

    const order = await Order.findOne({ orderId });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    const currentPaidAmount = order.paidAmount || 0;
    const newPaidAmount = currentPaidAmount + amount;
    
    if (newPaidAmount > order.totalPrice) {
      return res.status(400).json({
        success: false,
        message: "Payment amount cannot exceed total order amount"
      });
    }

    order.paidAmount = newPaidAmount;
    await order.save();

    return res.status(200).json({
      success: true,
      message: "Payment added successfully",
      data: order
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


export const cancelOrderAndRestoreCart = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({ orderId });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found"
      });
    }

    if (order.orderStatus === "cancelled") {
      return res.status(400).json({
        success: false,
        message: "Order already cancelled"
      });
    }

    if (order.orderStatus === "delivered") {
      return res.status(400).json({
        success: false,
        message: "Delivered order cannot be cancelled"
      });
    }

    // 🔹 Find or create cart
    let cart = await Cart.findOne({ farmerId: order.farmerId });

    if (!cart) {
      cart = new Cart({
        farmerId: order.farmerId,
        items: [],
        totalItems: 0,
        totalPrice: 0
      });
    }

    // 🔹 Restore items to cart
    order.items.forEach(orderItem => {
      const cartItemIndex = cart.items.findIndex(
        item => item.productId.toString() === orderItem.productId.toString()
      );

      if (cartItemIndex > -1) {
        // Merge quantity
        cart.items[cartItemIndex].quantity += orderItem.quantity;
        cart.items[cartItemIndex].subTotal =
          cart.items[cartItemIndex].quantity *
          cart.items[cartItemIndex].unitPrice;
      } else {
        cart.items.push({
          productId: orderItem.productId,
          quantity: orderItem.quantity,
          unitPrice: orderItem.unitPrice,
          subTotal: orderItem.subTotal
        });
      }
    });

    // 🔹 Recalculate cart totals
    cart.totalItems = cart.items.reduce(
      (sum, item) => sum + item.quantity,
      0
    );

    cart.totalPrice = cart.items.reduce(
      (sum, item) => sum + item.subTotal,
      0
    );

    await cart.save();

    // 🔹 Update order status
    order.orderStatus = "cancelled";
    await order.save();

    return res.status(200).json({
      success: true,
      message: "Order cancelled and cart restored successfully"
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
