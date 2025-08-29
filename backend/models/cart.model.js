import mongoose from "mongoose";
import bookModel from "./book.model";

const cartSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: bookModel,
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: 1,
        max: 10
    }
}, { timestamps: true });

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;
