import Order from "../models/order.model.js";
import Gig from "../models/gig.model.js";

// Create a Cash-on-Consultation order (no online payment)
export const createCashOrder = async (req, res, next) => {
  try {
    const { gigId, title, price, img, sellerId } = req.body || {};

    let sourceGig = null;
    if (gigId) {
      try {
        sourceGig = await Gig.findById(gigId);
      } catch (_e) {
        // ignore invalid ObjectId errors and use payload fallback
      }
    }

    const order = new Order({
      gigId: sourceGig?._id?.toString() || String(gigId || "sample"),
      img: sourceGig?.cover || sourceGig?.images?.[0] || img || "",
      title: sourceGig?.title || title || "Consultation",
      price: sourceGig?.price || price || 0,
      sellerId: sourceGig?.userId || sellerId || "unknown",
      buyerId: req.userId || "guest",
      isCompleted: false,
      payment_intent: "cash",
    });

    const saved = await order.save();
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
};

export const listOrders = async (req, res, next) => {
  try {
    const filter = req.userId ? { $or: [{ sellerId: req.userId }, { buyerId: req.userId }] } : {};
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.status(200).json(orders);
  } catch (err) {
    next(err);
  }
};

