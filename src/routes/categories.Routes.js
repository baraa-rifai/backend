import express from "express";
import {
  createCategory,
  deleteCategory,
  getAllCategories,
  getCategoryById,
  getCategoryByName,
  updateCategory,
} from "../controller/categories.Controller.js";

const router = express.Router();

router.post("/category", createCategory);
router.get("/categories", getAllCategories);
router.get("/category/:id", getCategoryById);
router.get("/category/name", getCategoryByName);
router.put("/category/:id", updateCategory);
router.delete("/category/:id", deleteCategory);

export default router;