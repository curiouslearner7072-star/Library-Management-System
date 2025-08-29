import multer from 'multer';
import path from 'path';
import fs from 'fs';
import bookModel from '../models/book.model.js'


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

// add a new book



export const addBook = async (req, res) => {
    const uploadDataWithfile = upload.fields([{name:'thumbnail',maxCount:1},{name:'images',maxCount:8}])

    uploadDataWithfile(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: err.message, success: false });
        }

        try {
            console.log("body", req.body);
            console.log("files", req.files);

            let img = null;
            let imgArr = [];
            if(req.files['thumbnail'][0]){
                img = req.files['thumbnail'][0].filename
            }

            if (req.files["images"]) {
                for (let i = 0; i < req.files["images"].length; i++) {
                    imgArr.push(req.files["images"][i].filename);
                }
            }

            console.log(img)
            console.log(imgArr);
            const { title, author, category, status, description, stock, price } = req.body;

            const created = await bookModel.create({
                title,
                author,
                category,
                status,
                description,
                images: imgArr,
                stock,
                thumbnail:img,
                price
            });

            return res.status(201).json({
                data: created,
                message: "Book Added Successfully",
                success: true
            });
        } catch (err) {
            return res.status(500).json({ message: err.message, success: false });
        }
    });
};


export const getBooks = async (req, res) => {
    try {
        const books = await bookModel.find().populate("category");
        return res.status(200).json({
            data: books,
            message: "Books fetched successfully",
            filepath:'http://localhost:8001/static/',
            success: true
        })

    } catch (err) {
        return res.status(500).json({ message: err.message, success: false });
    }
}

// get single book by id
export const getBook = async (req, res) => {
    try {
        const bookId = req.params.book_id
        const book = await bookModel.findOne({ _id: bookId });

        if (!book) {
            return res.status(404).json({
                message: "Book not found",
                success: false
            });
        }

        return res.status(200).json({
            data: book,
            message: "Book fetched successfully",
            filepath:'http://localhost:8001/static/',
            success: true
        })

    } catch (err) {
        return res.status(500).json({ message: err.message, success: false });
    }
}

// update book
export const updateBook = async (req, res) => {
    const uploadDataWithfile = upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'images', maxCount: 8 }]);
    
    uploadDataWithfile(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: err.message, success: false });
        }

        try {
            const bookId = req.params.book_id;
            const { title, author, category, description, price, status } = req.body;
            
            let updatedData = { title, author, category, description, price, status };
            
            if (req.files["thumbnail"]) {
                updatedData.thumbnail = req.files["thumbnail"][0].filename;
            }

            if (req.files["images"]) {
                updatedData.images = req.files["images"].map(file => file.filename);
            }
            
            const updateResult = await bookModel.updateOne({ _id: bookId }, { $set: updatedData });
            
            if (updateResult.modifiedCount > 0) {
                return res.status(200).json({
                    message: "Book updated successfully",
                    success: true
                });
            }
            return res.status(400).json({
                message: "Book not found or no changes made",
                success: false
            });
        } catch (err) {
            return res.status(500).json({ message: err.message, success: false });
        }
    });
};


// delete book
export const deleteBook = async (req, res) => {
    try {
        const BookId = req.params.book_id;
        const deleteBook = await bookModel.deleteOne({ _id: BookId });

        if (deleteBook.deletedCount > 0) {
            return res.status(200).json({
                message: "Book deleted successfully",
                success: true
            })
        }
        return res.status(400).json({
            massage: "Book not found",
            success: false
        });

    } catch (err) {
        return res.status(500).json({ message: err.message, success: false });
    }
}


