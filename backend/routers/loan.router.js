import express from 'express';
import { addloanBook, getLoans, getLoan, updateLoan, deleteLoan } from '../controllers/loan.controller';

const router = express.Router();
router.post("/add-loan-book",addloanBook);
router.get("/get-loans", getLoans);
router.get("/get-loan/:loan_id", getLoan);
router.put("/update-loan/:loan_id", updateLoan);
router.delete("/delete-loan/:loan_id", deleteLoan);

export default router