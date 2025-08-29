import multer from "multer";
import path from "path";
import fs from "fs";
import bookCategoryModel from "../models/bookCategory.model.js";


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

// Add a new book category

export const addBookCategory = async (req, res) => {
    try {
        console.log(req.body)
        const { name, description } = req.body;
        const created = await bookCategoryModel.create({
            name,
            description
        })
        if (!name) {
            return res.status(400).json({ message: "Category name is required" });
        }
        return res.status(200).json({
            data: created,
            message: "Book category created successfully",
            success: true
        })

    } catch (err) {
        return res.status(500).json({ message: err.message, success: false });
    }
}

// Get all book categories

export const getBookCategories = async (req, res) => {
    try {
        const categories = await bookCategoryModel.find();
        return res.status(200).json({
            data: categories,
            message: "Books categories fetched successfully",
            success: true
        })
    } catch (error) {
        return res.status(500).json({ message: err.message, success: false });

    }
}

// Get a single book category by ID

export const getBookCategory = async (req, res) => {
    try {
        const categoryId = req.params.category_id;
        const category = await bookCategoryModel.findOne({ _id: categoryId });

        if (!category) {
            return res.status(404).json({
                message: "Category not found",
                success: false
            });
        }

        return res.status(200).json({
            data: category,
            message: "Book category fetched successfully",
            success: true
        });

    } catch (error) {
        return res.status(500).json({ message: err.message, success: false });

    }
}

// Update a book category

export const updateBookCategory = async (req, res) => {
    try {
        const categoryId = req.params.category_id;
        const { name, description } = req.body;
        

        if (!name) {
            return res.status(400).json({ error: 'Name is required' });
          }

        const updatedCategory = await bookCategoryModel.updateOne({ _id: categoryId }, {
            $set: {
                name,
                description
            }
        })
        

        if (updatedCategory.modifiedCount > 0) {
            return res.status(200).json({
                data: updatedCategory,
                message: "Book category updated successfully",
                success: true
            });
        }

        return res.status(400).json({
            message: "Something went wrong",
            success: false
        })

    } catch (error) {
        return res.status(500).json({ message: err.message, success: false });

    }
}

// Delete a book category

export const deleteBookCategory = async (req, res) => {
    try {
        const categoryId = req.params.category_id;
        const deletedCategory = await bookCategoryModel.deleteOne({ _id: categoryId });

        if (deletedCategory.deletedCount > 0) {
            return res.status(200).json({
                message: "Book category deleted successfully",
                success: true
            })
        }
        return res.status(400).json({
            massage: "Category not found",
            success: false
        });

    } catch (error) {
        return res.status(500).json({ message: err.message, success: false });

    }
}
