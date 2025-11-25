import { Router } from "express";

import {
  createOrder,
  getOrderById,
  getOrders,
  getStats,
  search,
} from "../controller/orders.controller.js";

const router = Router();

router.get("/", getOrders);
router.get("/stats", getStats);
router.get("/search", search);
router.get("/:id", getOrderById);
router.post("/", createOrder);

export default router;
