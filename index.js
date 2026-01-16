require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// 1. IMPORT ROUTES
const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./routes/productRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const settingsRoutes = require('./routes/settingsRoutes');

const app = express();

// 2. MIDDLEWARE 
// Crucial: express.json() allows the 'Edit' data and 'Silver Rate' to be read by the server
app.use(express.json()); 
app.use(cors());

// 3. ATTACH ROUTES
// All logic for products (Add/Edit/Delete) is now in productRoutes
app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/analytics', analyticsRoutes);
// All logic for settings (WhatsApp/Silver Rate) is in settingsRoutes
app.use('/api/settings', settingsRoutes); 

// 4. TEST ROUTE
app.get('/', (req, res) => {
    res.send("Pavithra Jewellery Backend is Live and Calculation-Ready!");
});

// 5. DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ Connected to MongoDB Atlas!"))
    .catch((err) => console.error("❌ MongoDB connection error:", err));

// 6. START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`💡 Tip: Update Silver Rate in Settings to refresh GM-based prices.`);
});