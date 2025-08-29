import express  from "express";

import { addBookCategory, getBookCategories, getBookCategory, updateBookCategory, deleteBookCategory } from "../controllers/bookCategory.controller";

const router = express.Router();

router.post("/add-category", addBookCategory);
router.get("/get-categories", getBookCategories);
router.get("/get-category/:category_id", getBookCategory);
router.put("/update-category/:category_id", updateBookCategory);
router.delete("/delete-category/:category_id", deleteBookCategory);

export default router;