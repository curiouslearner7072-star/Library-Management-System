import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const loanSchema = new Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User", 
        required: true 
    },
    book: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "Book", 
        required: true },
    issuedDate: { 
        type: Date, 
        default: Date.now 
    },
    dueDate: { 
        type: Date, 
        required: true 
    },
    returnDate: { 
        type: Date 
    },
    status: { 
        type: String, 
        enum: ["borrowed", "returned", "overdue"], 
        default: "borrowed" }
});


export default mongoose.model("Loan", loanSchema);
