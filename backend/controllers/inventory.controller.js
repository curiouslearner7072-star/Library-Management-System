import bookModel from '../models/book.model.js';
import Book from '../models/book.model.js';

// Get All Books with Stock Status

export const getInventory = async (req, res) =>{
    try {
        const books = await bookModel.find().populate("category");
        console.log(books)
        return res.status(200).json({
            data: books,
            message: "Inventory fetched successfully",
            success: true
        });
    } catch (error) {
        return res.status(500).json({ message: err.message, success: false });
    }
};

// Check Stock Levels
export const checkStock = async (req, res) =>{
    try {
        const stockId = req.params.stock_id
        const lowStockBooks = await bookModel.findOne({_id: stockId})

        if (!lowStockBooks){
            return res.status(404).json({ 
                message: "Book not found", 
                success: false });
        }
        return res.status(200).json({
            data: {title: title, stockId: stockId}, 
            message: "Stock level fetched successfully",
            success: true
        });
    } catch (error) {
        return res.status(500).json({ message: err.message, success: false });
    }
}