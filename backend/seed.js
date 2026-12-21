import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";
import Category from "./models/Category.js";
import Product from "./models/Product.js";
import Order from "./models/Order.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected for Seeding...");

    await User.deleteMany();
    await Category.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();

    const createdUsers = await User.insertMany([
      {
        name: "Admin User",
        email: "admin@example.com",
        password: "password123",
        role: "admin",
      },
      {
        name: "Rahul Sharma",
        email: "rahul@example.com",
        password: "password123",
        role: "user",
      },
    ]);

    const createdCategories = await Category.insertMany([
      { name: "Electronics", description: "Mobiles, Laptops and Gadgets" },
      { name: "Clothing", description: "Men and Women Fashion" },
    ]);

    const createdProducts = await Product.insertMany([
      {
        name: "iPhone 15",
        description: "Latest Apple Smartphone with A16 Bionic chip",
        price: 75000,
        category: createdCategories[0]._id,
        stock: 15,
        image: "https://placeholder.com",
      },
      {
        name: "Cotton T-Shirt",
        description: "100% Pure Cotton Casual T-Shirt",
        price: 799,
        category: createdCategories[1]._id,
        stock: 50,
        image: "https://placeholder.com",
      },
    ]);

    await Order.create({
      user: createdUsers[1]._id,
      products: [
        { product: createdProducts[0]._id, quantity: 1 },
        { product: createdProducts[1]._id, quantity: 2 },
      ],
      totalAmount: 76598,
      status: "Pending",
    });

    console.log("Dummy Data Added Successfully!");
    process.exit();
  } catch (error) {
    console.error("Seeding Error:", error.message);
    process.exit(1);
  }
};

seedDatabase();
