import bcrypt from "bcrypt";
import Category from "../models/category.js";
import Product from "../models/product.js";

export const Get = (Model) => async (_req, res) => {
  try {
    const data = Model.modelName === "Product"
      ? await Model.find().populate("category", "type_product").sort({ createdAt: -1 })
      : await Model.find();
    res.send({ message: "Data fetched successfully", data });
  } catch {
    res.status(500).send({ message: "Internal server error" });
  }
};

export const GetOne = (Model) => async (req, res) => {
  try {
    const data = await Model.findById(req.params.id);
    if (!data) return res.status(404).send({ message: "Data not found" });
    return res.send({ message: "Data fetched successfully", data });
  } catch {
    return res.status(500).send({ message: "Internal server error" });
  }
};

export const Post = (Model) => async (req, res) => {
  try {
    if (Model.modelName === "Admins") {
      const { AdminName, email, password } = req.body;
      if (!AdminName || !email || !password) return res.status(400).send({ message: "Requires all fields" });
      if (await Model.findOne({ email })) return res.status(409).send({ message: "Admin already exists" });
      const admin = await Model.create({ AdminName, email, password: await bcrypt.hash(password, 10) });
      return res.status(201).send({ message: "Admin created successfully", Admin: admin });
    }

    if (Model.modelName === "cart1") {
      const { productId } = req.body;
      const product = await Product.findById(productId);
      if (!product) return res.status(404).send({ message: "Product not found" });

      const cartItem = await Model.findOneAndUpdate(
        { User: req.User, productId: product._id },
        {
          $setOnInsert: {
            productId: product._id, User: req.User, itemName: product.itemName,
            image: product.image, color: product.color, price: product.price,
            description: product.description
          },
          $inc: { quantity: 1 }
        },
        { new: true, upsert: true, runValidators: true }
      );
      return res.status(201).send({ message: "Cart updated successfully", data: cartItem });
    }

    const data = await Model.create(req.body);
    return res.status(201).send({ message: "Data created successfully", data });
  } catch (error) {
    return res.status(500).send({ message: "Internal server error", error: error.message });
  }
};

export const Put = (Model) => async (req, res) => {
  try {
    const filter = Model.modelName === "cart1" ? { _id: req.params.id, User: req.User } : { _id: req.params.id };
    const update = Model.modelName === "cart1" ? { quantity: Number(req.body.quantity) } : req.body;
    if (Model.modelName === "cart1" && (!Number.isInteger(update.quantity) || update.quantity < 1)) {
      return res.status(400).send({ message: "Quantity must be at least 1" });
    }
    const data = await Model.findOneAndUpdate(filter, update, { new: true, runValidators: true });
    if (!data) return res.status(404).send({ message: "Data not found" });
    return res.send({ message: "Data updated successfully", data });
  } catch (error) {
    return res.status(500).send({ message: "Internal server error", error: error.message });
  }
};

export const Delete = (Model) => async (req, res) => {
  try {
    const filter = Model.modelName === "cart1" ? { _id: req.params.id, User: req.User } : { _id: req.params.id };
    const data = await Model.findOneAndDelete(filter);
    if (!data) return res.status(404).send({ message: "Data not found" });
    return res.send({ message: "Data deleted successfully", data });
  } catch {
    return res.status(500).send({ message: "Internal server error" });
  }
};

export const get = async (req, res) => {
  try {
    const category = await Category.findOne({ type_product: req.params.categoryName });
    if (!category) return res.status(404).send({ message: "Category not found" });
    const data = await Product.find({ category: category._id }).sort({ createdAt: -1 });
    return res.status(200).send({ message: "Products fetched successfully", data });
  } catch (error) {
    return res.status(500).send({ message: "Internal server error", error: error.message });
  }
};

export const Search = (Model) => async (req, res) => {
  try {
    const data = await Model.find({ itemName: { $regex: req.params.query, $options: "i" } });
    res.status(200).send({ message: "Search result fetched successfully", data });
  } catch (error) {
    res.status(500).send({ message: "Internal server error", error: error.message });
  }
};

export const CartGet = (Model) => async (req, res) => {
  try {
    const data = await Model.find({ User: req.User }).sort({ updatedAt: -1 });
    res.status(200).send({ message: "Cart fetched successfully", data });
  } catch (error) {
    res.status(500).send({ message: "Internal server error", error: error.message });
  }
};
