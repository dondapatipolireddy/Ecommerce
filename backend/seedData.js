import mongoose from "mongoose";
import { url } from "./env";
import Category from "./models/category.js";
import Product from "./models/product.js";

const categories = ["Electronics", "Groceries", "Books", "Furniture", "Fashion", "BeautyProducts", "Sports", "Home", "Food & Health"];

const catalog = {
  Electronics: ["Wireless Headphones", "Smart Watch", "Bluetooth Speaker", "Mechanical Keyboard", "Wireless Mouse", "Android Tablet", "Portable SSD", "4K Webcam", "Fast Charger", "Power Extension Board", "Wireless Earbuds", "Gaming Monitor", "Laptop Stand", "Smart LED Bulb", "Action Camera"],
  Groceries: ["Basmati Rice 5 kg", "Toor Dal 1 kg", "Cold Pressed Mustard Oil", "Whole Wheat Atta 5 kg", "Masala Tea 500 g", "Organic Honey 500 g", "Mixed Dry Fruits", "Peanut Butter", "Breakfast Oats", "Tomato Ketchup", "Brown Sugar", "Black Pepper", "Turmeric Powder", "Pasta Pack", "Coconut Milk"],
  Books: ["Atomic Habits", "The Psychology of Money", "Ikigai", "Rich Dad Poor Dad", "Deep Work", "The Alchemist", "Think Like a Monk", "Do Epic Shit", "Wings of Fire", "The Monk Who Sold His Ferrari", "Start With Why", "Sapiens", "The 5 AM Club", "Pride and Prejudice", "Harry Potter Novel"],
  Furniture: ["Ergonomic Study Chair", "Scandinavian Lounge Chair", "Solid Wood Coffee Table", "Three Door Wardrobe", "Bedside Table", "Fabric Sofa", "Wall Mounted Bookshelf", "Dining Table Set", "TV Unit", "Shoe Storage Bench", "Office Desk", "Floor Lamp", "Storage Cabinet", "Recliner Chair", "Wooden Mirror"],
  Fashion: ["Men's Cotton Casual Shirt", "Women's Everyday Sneakers", "Slim Fit Denim Jeans", "Printed Cotton Kurta", "Canvas Backpack", "Classic Analog Watch", "Oversized Hoodie", "Running Shoes", "Leather Belt", "Polarized Sunglasses", "Floral Summer Dress", "Men's Formal Blazer", "Cotton Polo T-Shirt", "Women's Handbag", "Baseball Cap"],
  BeautyProducts: ["Vitamin C Face Serum", "Shea Body Lotion", "Matte Lipstick", "Sunscreen SPF 50", "Gentle Face Wash", "Hair Repair Shampoo", "Coconut Hair Oil", "Makeup Brush Set", "Aloe Vera Gel", "Perfume Eau de Parfum", "Face Sheet Mask", "Nail Polish Set", "Beard Grooming Kit", "Body Scrub", "Eyebrow Pencil"],
  Sports: ["Training Football", "Yoga Mat", "Cricket Bat", "Gym Dumbbell Set", "Badminton Racket", "Sports Water Bottle", "Resistance Bands", "Cycling Helmet", "Running Cap", "Skipping Rope", "Tennis Ball Set", "Basketball", "Sports Gloves", "Foam Roller", "Fitness Tracker"],
  Home: ["Non-Stick Cookware Set", "Cotton Bedsheet Set", "Stainless Steel Bottle", "Ceramic Coffee Mug", "LED Table Lamp", "Kitchen Storage Jars", "Bath Towel Set", "Indoor Planter", "Laundry Basket", "Wall Clock", "Electric Kettle", "Vacuum Cleaner", "Curtain Set", "Photo Frame", "Cushion Cover Set"],
  "Food & Health": ["Protein Bar Variety Pack", "Organic Green Tea", "Almonds 500 g", "Multivitamin Tablets", "Peanut Butter Protein", "Herbal Immunity Tea", "Chia Seeds 500 g", "Muesli Breakfast Mix", "Apple Cider Vinegar", "Dark Chocolate Granola", "Whey Protein Powder", "Pumpkin Seeds", "Probiotic Yogurt", "Fruit Smoothie Mix", "Electrolyte Powder"]
};

const productProfiles = {
  Electronics: [119.9, "electronics,gadget"], Groceries: [99, "grocery,food"], Books: [249, "book,reading"], Furniture: [2499, "furniture,interior"], Fashion: [499, "fashion,clothing"], BeautyProducts: [199, "beauty,cosmetics"], Sports: [299, "sports,fitness"], Home: [249, "home,kitchen"], "Food & Health": [149, "healthy-food,nutrition"]
};

const products = Object.entries(catalog).flatMap(([category, names], categoryIndex) => {
  const [basePrice, imageTags] = productProfiles[category];
  return names.map((itemName, index) => {
    const price = Math.round(basePrice * (index + 2.5));
    return {
      itemName, category, color: index % 2 ? "Classic" : "Premium", price,
      originalPrice: Math.round(price * 1.35), rating: 4 + ((index % 7) / 10), ratingCount: 120 + index * 137,
      description: `A quality ${itemName.toLowerCase()} selected for everyday value and dependable use.`,
      image: `https://loremflickr.com/900/700/${encodeURIComponent(`${itemName},${imageTags}`)}?lock=${categoryIndex * 20 + index + 1}`
    };
  });
});

async function seed() {
  await mongoose.connect(url);
  await Product.deleteMany({});
  await Category.deleteMany({});
  const createdCategories = await Category.insertMany(categories.map((type_product) => ({ type_product })));
  const categoryIds = new Map(createdCategories.map((category) => [category.type_product, category._id]));
  await Product.insertMany(products.map(({ category, ...product }) => ({ ...product, category: categoryIds.get(category) })));
  console.log(`Seeded ${createdCategories.length} categories and ${products.length} products.`);
  await mongoose.disconnect();
}

seed().catch(async (error) => {
  console.error("Seeding failed:", error);
  await mongoose.disconnect();
  process.exit(1);
});
