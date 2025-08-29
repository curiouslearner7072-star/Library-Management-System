import express from "express";
import { getInventory, checkStock } from "../controllers/inventory.controller.js";

const router = express.Router();

router.get("/", getInventory); // Get all books with stock status
router.get("/:stock_id", checkStock); // Check stock of a specific book

export default router;