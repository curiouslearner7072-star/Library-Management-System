import mongoose from 'mongoose';

const Schema = mongoose.Schema;

const bookSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'BookCategory'
    },
    description: {
        type: String,
        default: null
    },
    status: {
        type: String,
        enum: ['available', 'borrowed'],
        default: 'available'
    },
    thumbnail:{
        type:String,
        default:null
    },
    images:{
        type:Array,
        default:[]
    },
    stock: {
        type: Number,
        required: true,
        default: 1
    },
    price: {
        type: Number,
        required: true,
    },
    createdAt: {
        type: Date,
        default: Date.now()
    }

});

export default mongoose.model("book", bookSchema);
