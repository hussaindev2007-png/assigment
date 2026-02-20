import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {  roleMiddleware } from "../middlewares/roleMiddleware.js";
import { createProduct, getAllProducts, getProductById, updateProduct, deleteProduct } from "../controllers/productController.js";

export const router = express.Router();

router.get("/", getAllProducts);
router.get("/:id", getProductById);


router.post("/add", protect, roleMiddleware("admin"), createProduct);
router.put("/:id", protect, roleMiddleware("admin"), updateProduct);
router.delete("/:id", protect, roleMiddleware("admin"), deleteProduct);

export default router;
