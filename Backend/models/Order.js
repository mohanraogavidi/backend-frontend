import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true 
    },

    items: [
      {
        product: { type: Object, required: true }, // full product object
        quantity: { type: Number, required: true },
        selectedSize: { type: String, default: null }
      }
    ],

    totalAmount: { type: Number, required: true },
    paymentId: { type: String, required: true },
    paymentMethod: { type: String, required: true },

    status: { 
      type: String, 
      default: "Placed",
      enum: ["Placed", "Paid", "Failed"]
    }
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
