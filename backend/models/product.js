import mongoose from "mongoose";

const productItem = new mongoose.Schema({
  itemName: { type: String, required: true, trim: true },
  image: { type: String, required: true },
  color: { type: String, trim: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number },
  rating: { type: Number, min: 0, max: 5 },
  ratingCount: { type: Number, min: 0 },
  description: { type: String, trim: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true }
}, { timestamps: true });

const Product = mongoose.model("Product", productItem);
export default Product;
