import express from "express";
import { getCart, addItem, updateQuantity, removeItem } from "../controllers/cart.controller.js";
import { auth } from '../middleware/auth.middleware';

const router = express.Router();

router.get('/get-cart',auth, getCart);
router.post("/add-item",auth, addItem);
router.put("/update-item/:item_id",auth, updateQuantity);
router.delete("/delete-item/:item_id",auth, removeItem);

export default router;
