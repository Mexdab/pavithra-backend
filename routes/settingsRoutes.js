const express = require('express');
const router = express.Router();
const Settings = require('../models/Settings');

// GET: Fetch current settings (WhatsApp Number & Daily Silver Rate)
router.get('/', async (req, res) => {
    try {
        const settings = await Settings.findOne();
        // Fallback to default values if no settings document exists yet
        res.json(settings || { 
            whatsappNumber: "918129504003", 
            silverRate: 0 
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT: Update settings (Includes Daily Silver Rate logic)
router.put('/', async (req, res) => {
    try {
        // Now extracting both values from the request body
        const { whatsappNumber, silverRate } = req.body; 
        
        if (!whatsappNumber) {
            return res.status(400).json({ message: "WhatsApp number is required." });
        }

        // Update the single settings document with new number and market rate
        const updatedSettings = await Settings.findOneAndUpdate(
            {}, 
            { 
                whatsappNumber, 
                silverRate: Number(silverRate) || 0 // Ensure silverRate is stored as a number
            }, 
            { 
                new: true, 
                runValidators: true, 
                upsert: true // Creates the document if it's the first time
            } 
        );
        
        res.status(200).json(updatedSettings);
    } catch (error) {
        res.status(500).json({ 
            message: "Internal server error.", 
            details: error.message 
        });
    }
});

module.exports = router;