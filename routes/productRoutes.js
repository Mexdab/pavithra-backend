const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// 1. GET products for a SPECIFIC category
router.get('/category/:catId', async (req, res) => {
    try {
        const products = await Product.find({ categoryId: req.params.catId });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: "Error fetching products: " + err.message });
    }
});

// 2. POST (Add) a new product
router.post('/add', async (req, res) => {
    try {
        const { priceType, weight, makingCharges, basePrice } = req.body;

        const newProduct = new Product({
            name: req.body.name,
            description: req.body.description,
            imageUrl: req.body.imageUrl,
            categoryId: req.body.categoryId,
            categoryName: req.body.categoryName,
            priceType: priceType || 'PCS', 
            
            // Logic based on Price Type:
            // If FLAT: only basePrice matters.
            // If GM/PCS: weight and makingCharges are essential.
            weight: priceType === 'FLAT' ? 0 : (Number(weight) || 0),
            makingCharges: priceType === 'FLAT' ? 0 : (Number(makingCharges) || 0),
            basePrice: priceType === 'FLAT' ? (Number(basePrice) || 0) : 0
        });

        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (err) {
        res.status(400).json({ message: "Error saving product: " + err.message });
    }
});

// 3. PUT (Update/Edit) an existing product
router.put('/:id', async (req, res) => {
    try {
        const { priceType, weight, makingCharges, basePrice } = req.body;

        const updatedData = {
            name: req.body.name,
            description: req.body.description,
            imageUrl: req.body.imageUrl,
            priceType: priceType,
            categoryId: req.body.categoryId,
            categoryName: req.body.categoryName,
            
            // Clean data based on type
            weight: priceType === 'FLAT' ? 0 : Number(weight),
            makingCharges: priceType === 'FLAT' ? 0 : Number(makingCharges),
            basePrice: priceType === 'FLAT' ? Number(basePrice) : 0
        };

        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id, 
            updatedData, 
            { new: true, runValidators: true } 
        );

        if (!updatedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(updatedProduct);
    } catch (err) {
        res.status(500).json({ message: "Error updating product: " + err.message });
    }
});

// 4. DELETE a specific product
router.delete('/:id', async (req, res) => {
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) {
            return res.status(404).json({ message: "Product not found" });
        }
        res.json({ message: "Product deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: "Error deleting product: " + err.message });
    }
});

// 5. GET ALL products (Sorted by newest first)
router.get('/', async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });
        res.json(products);
    } catch (err) {
        res.status(500).json({ message: "Error fetching all products: " + err.message });
    }
});

module.exports = router;