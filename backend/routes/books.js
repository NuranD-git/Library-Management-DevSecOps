import authenticate, { requireAdmin, requireOwnerOrAdmin } from "../middleware/auth.js";
import express from "express"
import Book from "../models/Book.js"
import BookCategory from "../models/BookCategory.js"

const router = express.Router()

/* Get all books in the db */
router.get("/allbooks", async (req, res) => {
    try {
        const books = await Book.find({}).sort({ _id: -1 })
        res.status(200).json(books)
    }
    catch (err) {
        return res.status(504).json("Request failed");
    }
})

/* Get Book by book Id */
router.get("/getbook/:id", async (req, res) => {
    try {
        const book = await Book.findById(req.params.id)
        res.status(200).json(book)
    }
    catch (err) {
        return res.status(500).json("Request failed")
    }
})

/* Get books by category name*/
router.get("/", async (req, res) => {
    const category = req.query.category
    if (typeof category !== "string") return res.status(400).json("Invalid category")
    try {
        const books = await BookCategory.findOne({ categoryName: category }).populate("books")
        res.status(200).json(books)
    }
    catch (err) {
        return res.status(504).json("Request failed")
    }
})

/* Adding book */
router.post("/addbook", authenticate, requireAdmin, async (req, res) => {
    if (req.user && req.user.isAdmin === true) {
        try {
            const newbook = await new Book({
                bookName: req.body.bookName,
                alternateTitle: req.body.alternateTitle,
                author: req.body.author,
                bookCountAvailable: req.body.bookCountAvailable,
                language: req.body.language,
                publisher: req.body.publisher,
                bookStatus: req.body.bookStatus || req.body.bookSatus,
                categories: req.body.categories
            })
            const book = await newbook.save()
            await BookCategory.updateMany({ '_id': book.categories }, { $push: { books: book._id } });
            res.status(200).json(book)
        }
        catch (err) {
            res.status(504).json("Request failed")
        }
    }
    else {
        return res.status(403).json("You dont have permission to delete a book!");
    }
})

/* Addding book */
router.put("/updatebook/:id", authenticate, requireAdmin, async (req, res) => {
    if (req.user && req.user.isAdmin === true) {
        try {
            await Book.findByIdAndUpdate(req.params.id, {
                $set: Object.fromEntries(Object.entries(req.body).filter(([key]) => ["bookName","alternateTitle","author","bookCountAvailable","language","publisher","bookStatus","categories"].includes(key))),
            });
            res.status(200).json("Book details updated successfully");
        }
        catch (err) {
            res.status(504).json("Request failed");
        }
    }
    else {
        return res.status(403).json("You dont have permission to delete a book!");
    }
})

/* Remove book  */
router.delete("/removebook/:id", authenticate, requireAdmin, async (req, res) => {
    if (req.user && req.user.isAdmin === true) {
        try {
            const _id = req.params.id
            const book = await Book.findOne({ _id })
            if(book === null){
                return res.status(404).json("Book not found");
            }
            await book.deleteOne()
            await BookCategory.updateMany({ '_id': book.categories }, { $pull: { books: book._id } });
            res.status(200).json("Book has been deleted");
        } catch (err) {
            console.error("Request failed");
            return res.status(504).json("Request failed");
        }
    } else {
        return res.status(403).json("You dont have permission to delete a book!");
    }
})

export default router