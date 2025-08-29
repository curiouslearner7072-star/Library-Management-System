import express from 'express';
import { addBook, deleteBook, getBooks, getBook, updateBook } from '../controllers/book.controller.js';
import { auth} from '../middleware/auth.middleware.js'

const router = express.Router();

router.post("/add-book", addBook);
router.get("/get-books", getBooks);
router.get("/get-book/:book_id", getBook);
router.put("/update-book/:book_id", updateBook);
router.delete("/delete-book/:book_id", deleteBook);

export default router;
