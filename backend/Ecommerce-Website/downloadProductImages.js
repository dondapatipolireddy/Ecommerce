import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import mongoose from "mongoose";
import { url } from "./env";
import Product from "./models/product.js";

const outputDir = join(process.cwd(), "..", "..", "frontend", "Ecommerce-Website", "public", "products");

const pause = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function downloadProductImage(product, index) {
  const imageUrl = `https://loremflickr.com/900/700/${encodeURIComponent(`${product.itemName},product`)}?lock=${index + 1000}`;
  const response = await fetch(imageUrl, { redirect: "follow" });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
  const fileName = `${product._id}.jpg`;
  await writeFile(join(outputDir, fileName), Buffer.from(await response.arrayBuffer()));
  await Product.updateOne({ _id: product._id }, { image: `/products/${fileName}` });
}

async function main() {
  await mongoose.connect(url);
  await mkdir(outputDir, { recursive: true });
  const products = await Product.find().sort({ _id: 1 });
  let completed = 0;

  for (const [index, product] of products.entries()) {
    try {
      await downloadProductImage(product, index);
      completed += 1;
      console.log(`[${completed}/${products.length}] ${product.itemName}`);
    } catch (error) {
      console.error(`Failed: ${product.itemName} — ${error.message}`);
    }
    await pause(250);
  }

  console.log(`Saved ${completed} local product images.`);
  await mongoose.disconnect();
}

main().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
