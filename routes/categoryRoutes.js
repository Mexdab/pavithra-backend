const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const Product = require('../models/Product'); // IMPORTED for cascading delete

// GET all categories
router.get('/', async (req, res) => {
    try {
        const categories = await Category.find();
        res.json(categories);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST a new category
router.post('/add', async (req, res) => {
    const category = new Category({
        name: req.body.name,
        slug: req.body.name.toLowerCase().split(' ').join('-')
    });

    try {
        const newCategory = await category.save();
        res.status(201).json(newCategory);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE a category (with CASCADING DELETE for products)
router.delete('/:id', async (req, res) => {
    try {
        const categoryId = req.params.id;

        // 1. DELETE ALL PRODUCTS IN THIS CATEGORY FIRST
        // This ensures no "orphaned" products remain in the database
        const productDeleteResult = await Product.deleteMany({ categoryId: categoryId });
        console.log(`Deleted ${productDeleteResult.deletedCount} products for category: ${categoryId}`);

        // 2. DELETE THE CATEGORY
        const deletedCategory = await Category.findByIdAndDelete(categoryId);
        
        if (!deletedCategory) {
            return res.status(404).json({ message: "Category not found" });
        }

        res.json({ 
            message: "Category and associated products deleted successfully",
            deletedProductsCount: productDeleteResult.deletedCount 
        });
    } catch (err) {
        res.status(500).json({ message: "Error during delete: " + err.message });
    }
});

module.exports = router;