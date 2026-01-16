const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
    whatsappNumber: { 
        type: String, 
        required: true,
        default: "918129504003" 
    },
    // NEW: Daily Silver Rate per Gram
    // Admin updates this once a day to refresh prices for all GM-type products
    silverRate: {
        type: Number,
        default: 0,
        required: true
    }
}, { timestamps: true }); // Adds createdAt and updatedAt timestamps automatically

module.exports = mongoose.model('Settings', settingsSchema);