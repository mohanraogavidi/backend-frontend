import Order from "../models/Order.js";

export const placeOrder = async (req, res) => {
  try {
    const { userId, items, totalAmount, paymentId, paymentMethod } = req.body;

    if (!userId || !items || !totalAmount || !paymentId || !paymentMethod) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newOrder = new Order({
      userId,
      items,
      totalAmount,
      paymentId,
      paymentMethod,
      status: "Paid"
    });

    await newOrder.save();

    res.json({
      message: "Order placed successfully",
      order: newOrder,
    });

  } catch (err) {
    console.error("Order Save Error:", err);
    res.status(500).json({ message: err.message });
  }
};
