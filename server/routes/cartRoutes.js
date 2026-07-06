import express from "express";

const router = express.Router();

import {
  addToCart,
  getUserCart,
  removeCartItem,
  updateCartQuantity,
} from "../controllers/cartController.js";

import { protect } from "../middleware/authMiddleware.js";

router.post("/", protect, addToCart);

router.get("/", protect, getUserCart);

router.delete("/:id", protect, removeCartItem);

router.put("/:id", protect, updateCartQuantity);

export default router;