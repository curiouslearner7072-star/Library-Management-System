import cartModel from "../models/cart.model.js";
import bookModel from "../models/book.model.js"; 

// Get user's cart
export const getCart = async (req, res) => {
    try {
        const userId = req.user._id;
        console.log(req.user,"jkoimokokjkojo");
        const cart = await cartModel.find({user:userId}).populate('book');

        return res.status(200).json({
            data: cart,
            filepath:'http://localhost:8001/static/',
            success: true
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
};

// Add a book to cart
export const addItem = async (req, res) => {
    try {
        const { bookId } = req.body;
        const userId = req.user._id;

        const book = await bookModel.findById(bookId);
        if (!book) {
            return res.status(404).json({
                message: "Book not found",
                success: false
            });
        }

        const cartItem = await cartModel.findOne({ user: userId, book: bookId });

        if (cartItem) {
            let quantity = cartItem.quantity + 1;
            if (quantity > 10) {
                return res.status(400).json({
                    message: "Limit exceeded (Max: 10 per book)",
                    success: false
                });
            }
            await cartModel.updateOne({ _id: cartItem._id }, { $set: { quantity: quantity } });

            return res.status(200).json({
                message: "Quantity updated",
                success: true
            });
        }

        const newCartItem = new cartModel({
            book: bookId,
            user: userId,
            quantity: 1
        });
        await newCartItem.save();

        return res.status(201).json({
            message: "Book added to cart",
            success: true
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
};

// Update quantity (increase or decrease)
export const updateQuantity = async (req, res) => {
    try {
        const itemId = req.params.item_id;
        const type = req.query.type;

        const cartItem = await cartModel.findById(itemId);
        if (!cartItem) {
            return res.status(404).json({
                message: "Cart item not found",
                success: false
            });
        }

        let quantity = cartItem.quantity;

        if (type === "inc") {
            quantity += 1;
        } else if (type === "desc") {
            quantity -= 1;
        }

        if (quantity > 10) {
            return res.status(400).json({
                message: "Limit exceeded (Max: 10 per book)",
                success: false
            });
        }

        if (quantity === 0) {
            await cartModel.deleteOne({ _id: itemId });
            return res.status(200).json({
                message: "Book removed from cart",
                success: true
            });
        }

        const updated = await cartModel.updateOne({ _id: itemId }, { $set: { quantity: quantity } });

        if (updated.modifiedCount > 0) {
            return res.status(200).json({
                message: "Quantity updated",
                success: true
            });
        }

        return res.status(400).json({
            message: "Something went wrong",
            success: false
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
};

// Remove a book from the cart
export const removeItem = async (req, res) => {
    try {
        const itemId = req.params.item_id;
        const deleteItem = await cartModel.deleteOne({ _id: itemId });

        if (deleteItem.deletedCount > 0) {
            return res.status(200).json({
                message: "Book removed from cart",
                success: true
            });
        }

        return res.status(404).json({
            message: "Book not found in cart",
            success: false
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message,
            success: false
        });
    }
};
