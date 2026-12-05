import authenticate, { requireAdmin, requireOwnerOrAdmin } from "../middleware/auth.js";
import express from "express";
import BookCategory from "../models/BookCategory.js";

const router = express.Router();

router.get("/allcategories", async (req, res) => {
  try {
    const categories = await BookCategory.find({});
    res.status(200).json(categories);
  } catch (err) {
    return res.status(504).json("Request failed");
  }
});

router.post("/addcategory", authenticate, requireAdmin, async (req, res) => {
  try {
    const newcategory = await new BookCategory({
      categoryName: req.body.categoryName,
    });
    const category = await newcategory.save();
    res.status(200).json(category);
  } catch (err) {
    return res.status(504).json("Request failed");
  }
});

export default router;
