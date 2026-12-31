import mongoose from 'mongoose';
import { url } from './env';
import Category from './models/category.js';

async function getCategories() {
  try {
    await mongoose.connect(url + "/EcommerceWebsite");
    const categories = await Category.find();
    
    console.log("\n📋 CATEGORY IDs:\n");
    categories.forEach((cat) => {
      console.log(`${cat.type_product}: ${cat._id}`);
    });
    
    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

getCategories();
