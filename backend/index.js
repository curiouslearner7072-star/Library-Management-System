import dotenv from 'dotenv'
dotenv.config();
import express from "express"; 
import cors from "cors" 
const path = require("path");
import mongoose from "mongoose";


import BookRouter from "./routers/book.router.js";
import BookCategoryRouter from './routers/bookCategory.routes.js';
import CartRouter from './routers/cart.router.js'
import Contact from './routers/contact.routes.js'
import LoanRouter from "./routers/loan.router.js";
import UserRouter from "./routers/user.router.js";
import InventoryRouter from "./routers/inventory.routes.js";



const app = express();

app.use(cors()); 
app.use(express.json());
// const port = 8000;

const port = process.env.PORT;

app.use('/static',express.static('uploads'))    //serving static file


mongoose
  .connect("mongodb://127.0.0.1:27017/libraryDB")
  .then(() => console.log("DB Connected!"));

app.listen(port, () => {
  console.log("Server is running on port " + port); 
});


app.use(UserRouter);
app.use(BookRouter);
app.use(BookCategoryRouter);
app.use(CartRouter);
app.use(Contact);
app.use(LoanRouter);
app.use(InventoryRouter);














