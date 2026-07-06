import express from "express";

import {
  getAdminStats,
  getAllUsers,
} from "../controllers/adminController.js";

import {
  protect,
} from "../middleware/authMiddleware.js";

import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// ADMIN STATS
router.get(
  "/stats",
  protect,
  adminMiddleware,
  getAdminStats
);

// ALL USERS
router.get(
  "/users",
  protect,
  adminMiddleware,
  getAllUsers
);

export default router;