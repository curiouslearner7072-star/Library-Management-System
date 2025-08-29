import multer from 'multer';
import path from 'path';
import fs from 'fs';

import Loan from "../models/loan.model.js";
import Book from "../models/book.model.js";
import loanModel from "../models/loan.model.js";
import userModel from "../models/user.model.js";
import bookModel from "../models/book.model.js";

const LOAN_PERIOD_DAYS = 14; // 2 weeks
const FINE_PER_DAY = 5; // Fine amount per day for late returns

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        if (fs.existsSync('./uploads')) {
            cb(null, './uploads')
        } else {
            fs.mkdirSync("./uploads")
            cb(null, './uploads')
        }
    },
    filename: function (req, file, cb) {
        const orgName = file.originalname;
        const fname = path.parse(orgName).name
        const ext = path.parse(orgName).ext;
        const uniqueValue = Date.now();
        const filename = fname + '-' + uniqueValue + ext
        cb(null, filename)
    }
})

const upload = multer({ storage: storage })

// loan a book 

export const addloanBook = async (req, res) => {
    const uploadDataWithfile = upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'images', maxCount: 8 }])

    try {
        uploadDataWithfile(req, res, async (err) => {
            if (err) return res.status(400).json({ message: err.message, success: false })

            console.log('body', req.body);
            console.log('files', req.files)

            let img = null;
            let imgArr = [];
            if (req.files['thumbnail'][0]) {
                img = req.files['thumbnail'][0].filename
            }
        })
    } catch (error) {

    }



    // try {
    //     console.log(req.body)
    //     const { userId, bookId } = req.body;

    //     const User = await userModel.findOne({ _id: userId, _id: bookId })
    //     if (!User, !Book) {
    //         return res.status(404).json({
    //             message: "User not found",
    //             message: "Book not Found",
    //             success: "false"
    //         });
    //     }

    //     const existingLoan = userModel.findOne({ book: bookId, retunDate: null })
    //     if (existingLoan) {
    //         return res.status(400).json({
    //             message: "Book is already loaned",
    //             success: "false"
    //         });
    //     }
    //     // set due date

    //     const dueDate = new Date();
    //     dueDate.setDate(dueDate.getDate() + LOAN_PERIOD_DAYS);

    //     const newLoan = await Loan.create({
    //         user: userId,
    //         book: bookId,
    //         issuedDate: new Date(),
    //         dueDate: dueDate,
    //         status: "borrowed"
    //     });
    //     await userModel.findOne(bookId, { $inc: { quantity: -1 } });
    //     return res.status(201).json({
    //         message: "Book Loaned successfully",
    //         loan: newLoan,
    //         success: true
    //     });

    // } catch (err) {
    //     return res.status(500).json({ message: err.message, success: false });

    // }

};

// retun book

export const returnBook = async (req, res) => {
    try {
        console.log(req.body)
        const { loanId } = req.body;

        const loan = await loanModel.findOne(loanId);
        if (!loan)
            return res.status(404).json({
                message: "Loan record not found",
                success: false
            });

        if (loan.retunDate) {
            return res.status(400).json({
                message: "Book is already returnd",
                success: false
            })
        }

        const retunDate = new Date();
        let fineAmount = 0;



        if (retunDate > loan.dueDate) {
            const daysLate = Math.ceil((returnDate - loan.dueDate) / (1000 * 60 * 60 * 24));
            fineAmount = daysLate * FINE_PER_DAY;
        }

        loan.returnDate = returnDate;
        loan.status = "returned";
        loan.fineAmount = fineAmount;
        await loan.save();

        await bookModel.findByIdAndUpdate(loan.book, { $inc: { quantity: 1 } });

        return res.status(200).json({
            message: "Book returned successfully",
            fineAmount: fineAmount > 0 ? `Fine: ₹${fineAmount}` : "No fine",
            success: true
        });

    } catch (err) {
        return res.status(500).json({
            message: err.message,
            success: false
        });

    }


};

// get all loans

export const getLoans = async (req, res) => {
    try {
        const loansData = await loanModel.find().populate("user").populate("book");
        console.log(loansData)
        return res.status(200).json({
            data: loansData,
            massage: "Product Fetched",
            success: true
        })
    } catch (error) {
        return res.status(500).json({ message: err.message, success: false });
    }
};


// get single loan

export const getLoan = async (req, res) => {
    try {
        const loanid = req.params.loan_id
        const loanData = await loanModel.findOne({ _id: loanid }).populate("user").populate("book");
        return res.status(200).json({
            data: loanData,
            message: "Loan Fetched",
            success: true
        })
    } catch (error) {
        return res.status(500).json({ message: err.massage, success: false });

    }
};

// update loan details

export const updateLoan = async (req, res) => {
    try {
        const loanid = req.params.loan_id;
        const { user, book, issuedDate, dueDate, returnDate, status } = req.body;

        const updateLoan = await loanModel.updateOne({ _id: loanid }, {
            $set: {
                user: user,
                book: book,
                issuedDate: issuedDate,
                dueDate: dueDate,
                returnDate: returnDate,
                status: status
            }
        });

        if (updateLoan.modifiedCount > 0) {
            return res.status(200).json({
                message: "Loan data updated!",
                success: "true"
            });
        }
        return res.status(400).json({
            message: "Somthing went wrong",
            success: false,
        });

    } catch (err) {
        return res.status(500).json({ message: err.message, success: false });
    }
}


// delete loan record

export const deleteLoan = async (req, res) => {
    try {
        const loanid = req.params.loan_id;
        const deleteLoan = await loanModel.deleteOne({ _id: loanid });

        if (deleteLoan.deletedCount > 0) {
            return res.status(200).json({
                message: "Loan data deleted!",
                success: true
            })
        }
        return res.status(400).json({
            message: "Something went wrong",
            success: false
        })
    } catch (error) {
        return res.status(500).json({
            message: err.message,
            success: false
        })
    }
}

