import express from "express";
import { addToCart,getCartByFarmer, updateCartQuantity, removeCartItem, clearCart } from "../controllers/cart.controller.js";

const router = express.Router();

router.post("/", addToCart);

router.get("/:farmerId", getCartByFarmer);

router.put("/update-quantity", updateCartQuantity);

router.delete("/remove-item", removeCartItem);

router.delete("/clear/:farmerId", clearCart);

export default router;
