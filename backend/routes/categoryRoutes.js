import express from "express";
import { createCategory, getAllCategories } from "../controllers/categoryController.js";
import { protect, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllCategories);
router.post("/", protect, isAdmin, createCategory);

export default router;
