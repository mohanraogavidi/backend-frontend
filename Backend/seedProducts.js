import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected for Seeding"))
  .catch((err) => console.log("MongoDB Error:", err));

// ---------- FIXED FULL PRODUCT LIST WITH description ----------
const products = [
  // MENS
  {   
    name: "Linen Line Green Stripes Shirt",
    brand: "Snitch",
    price: 299,
    description: "Mens Wear Shirt",
    category: "mens",
    image: "/images/men1.jpg",
  },
  {
    name: "Men White Linen Cotton",
    brand: "Perch",
    price: 499,
    description: "Mens Wear Shirt",
    category: "mens",
    image: "/images/men2.jpg",
  },
  {
    name: "Original Tropical Beat",
    brand: "The Souled Store",
    price: 639,
    description: "Mens Wear Casual Shirt",
    category: "mens",
    image: "/images/men3.jpg",
  },
  {
    name: "Vintage Nirvana Men Oversized",
    brand: "PRONK",
    price: 1299,
    description: "Mens Wear Oversized Shirt",
    category: "mens",
    image: "/images/men4.jpg",
  },
  {
    name: "Vintage Nirvana Men Oversized",
    brand: "PRONK",
    price: 1299,
    description: "Mens Wear Oversized Shirt",
    category: "mens",
    image: "/images/men5.jpg",
  },
   {   
    name: "Linen Line Green Stripes Shirt",
    brand: "Snitch",
    price: 299,
    description: "Mens Wear Shirt",
    category: "mens",
    image: "/images/men1.jpg",
  },

  // WOMEN
  {
    name: "Red Silk Blend Heavy",
    brand: "PRONK",
    price: 799,
    description: "Women Traditional Wear",
    category: "women",
    image: "/images/women1.jpg",
  },
  {
    name: "Pink Crop Top Draped",
    brand: "Mabish By Sonal Jain",
    price: 489,
    description: "Women Western Wear",
    category: "women",
    image: "/images/women2.jpg",
  },
  {
    name: "Pink Georgette Saree",
    brand: "Akhilam",
    price: 829,
    description: "Women Saree",
    category: "women",
    image: "/images/women3.jpg",
  },
  {
    name: "Pure Soft Silk Handwork",
    brand: "SGF11",
    price: 699,
    description: "Women Silk Saree",
    category: "women",
    image: "/images/women4.jpg",
  },
  {
    name: "Pure Soft Silk Handwork",
    brand: "SGF11",
    price: 699,
    description: "Women Silk Saree",
    category: "women",
    image: "/images/women5.jpg",
  },

  // KIDS
  {
    name: "Kurta and Sharara for Girls",
    brand: "AJ Dezines",
    price: 199,
    description: "Kids Traditional Dress",
    category: "kids",
    image: "/images/kid1.jpg",
  },
  {
    name: "Silk Dhoti Kurta for Boys",
    brand: "AJ Dezines",
    price: 1505,
    description: "Kids Dhoti Kurta",
    category: "kids",
    image: "/images/kid2.jpg",
  },
  {
    name: "Pure Chanderi Sleeve Sherwani",
    brand: "BownBee",
    price: 679,
    description: "Kids Sherwani",
    category: "kids",
    image: "/images/kid3.jpg",
  },
  {
    name: "Floral Printed Nehru Jacket",
    brand: "KISAH",
    price: 399,
    description: "Kids Nehru Jacket",
    category: "kids",
    image: "/images/kid4.jpg",
  },
  {
    name: "Kurta with Dhoti and Jacket",
    brand: "Little Bansi",
    price: 399,
    description: "Kids Kurta Dhoti Set",
    category: "kids",
    image: "/images/kid5.jpg",
  },

  // SHOES
  {
    name: "Green Stripes Shirt Shoes",
    brand: "Snitch",
    price: 299,
    description: "Mens Shoes",
    category: "shoes",
    image: "/images/shoe1.jpg",
  },
  {
    name: "White Linen Cotton Shoes",
    brand: "Perch",
    price: 499,
    description: "Mens Shoes",
    category: "shoes",
    image: "/images/shoe2.jpg",
  },
  {
    name: "Original Tropical Beat Shoes",
    brand: "The Souled Store",
    price: 639,
    description: "Mens Shoes",
    category: "shoes",
    image: "/images/shoe3.jpg",
  },
  {
    name: "Nirvana Oversized Shoes",
    brand: "PRONK",
    price: 1299,
    description: "Mens Shoes",
    category: "shoes",
    image: "/images/shoe4.jpg",
  },
  {
    name: "Grey Sneakers",
    brand: "Campus",
    price: 1299,
    description: "Mens Sneakers",
    category: "shoes",
    image: "/images/shoe5.jpg",
  },

  // BAGS
  {
    name: "Snitch Bag",
    brand: "Snitch",
    price: 299,
    description: "Mens Bag",
    category: "bags",
    image: "/images/bag1.jpg",
  },
  {
    name: "Perch Bag",
    brand: "Perch",
    price: 499,
    description: "Mens Bag",
    category: "bags",
    image: "/images/bag2.jpg",
  },
  {
    name: "Original Beat Bag",
    brand: "The Souled Store",
    price: 639,
    description: "Mens Bag",
    category: "bags",
    image: "/images/bag3.jpg",
  },
  {
    name: "Vintage Nirvana Bag",
    brand: "PRONK",
    price: 1299,
    description: "Mens Bag",
    category: "bags",
    image: "/images/bag4.jpg",
  },
  {
    name: "Zouk Mandala Shoulder Bag",
    brand: "Zouk",
    price: 2023,
    description: "Women Shoulder Bag",
    category: "bags",
    image: "/images/bag5.jpg",
  },
];

// ---- SEED FUNCTION ----
async function seed() {
  try {
    await Product.deleteMany();
    console.log("Old Products Removed");

    await Product.insertMany(products);
    console.log("New Products Added Successfully");

    process.exit();
  } catch (err) {
    console.error("Seed Error:", err);
    process.exit(1);
  }
}

seed();