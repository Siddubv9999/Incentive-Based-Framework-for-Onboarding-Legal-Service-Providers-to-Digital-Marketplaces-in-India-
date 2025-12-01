import express from "express";
import { createCashOrder, listOrders } from "../controllers/order.controller.js";
import Order from "../models/order.model.js";

const router = express.Router();

// Cash order endpoints
router.get("/", listOrders);
router.post("/cash", createCashOrder);
router.delete("/:id", async (req, res, next) => {
  try {
    await Order.findByIdAndDelete(req.params.id);
    res.status(204).send();
  } catch (e) {
    next(e);
  }
});

export default router;