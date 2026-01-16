const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
    eventType: { 
        type: String, 
        enum: ['page_view', 'enquiry_click'], 
        required: true 
    },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Analytics', analyticsSchema);