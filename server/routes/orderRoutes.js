import express from "express";

import {
  placeOrder,
  getMyOrders,
  getAllOrders,
  markOrderDelivered,
} from "../controllers/orderController.js";

import {
  protect,
} from "../middleware/authMiddleware.js";

import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();


// PLACE ORDER
router.post(
  "/",
  protect,
  placeOrder
);


// MY ORDERS
router.get(
  "/myorders",
  protect,
  getMyOrders
);


// ADMIN GET ALL ORDERS
router.get(
  "/",
  protect,
  adminMiddleware,
  getAllOrders
);


// MARK DELIVERED
router.put(
  "/:id/deliver",
  protect,
  adminMiddleware,
  markOrderDelivered
);

export default router;