import mongoose from "mongoose";

const Cart = new mongoose.Schema({
  productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  itemName: { type: String, required: true },
  image: String,
  color: String,
  price: { type: Number, required: true },
  description: String,
  quantity: { type: Number, required: true, default: 1, min: 1 },
  User: { type: mongoose.Schema.Types.ObjectId, ref: "user1", required: true }
}, { timestamps: true });

Cart.index({ User: 1, productId: 1 }, { unique: true });

const cart1 = mongoose.model("cart1", Cart);
export default cart1;
