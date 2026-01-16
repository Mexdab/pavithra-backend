const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true 
    },
    // weight is required for PCS/GM but can be 0 for FLAT items
    weight: { 
        type: Number, 
        default: 0 
    }, 
    description: { 
        type: String 
    },
    imageUrl: { 
        type: String 
    },
    /**
     * priceType determines the final calculation logic:
     * PCS:  (Weight * SilverRate) + makingCharges (Flat labor fee)
     * GM:   (Weight * SilverRate) + (Weight * makingCharges) (Per gram fee)
     * FLAT: basePrice (Simple fixed price, ignores silver rate/weight)
     */
    priceType: { 
        type: String, 
        enum: ['GM', 'PCS', 'FLAT'], 
        default: 'PCS',
        required: true 
    },
    /**
     * makingCharges usage:
     * - Flat fee if priceType is 'PCS'
     * - Per-gram fee if priceType is 'GM'
     * - Ignored if priceType is 'FLAT'
     */
    makingCharges: { 
        type: Number, 
        default: 0
    },
    /** * basePrice usage:
     * - The ONLY price used if priceType is 'FLAT'
     * - Optional reference for PCS/GM
     */
    basePrice: { 
        type: Number, 
        default: 0 
    },
    categoryId: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Category', 
        required: true 
    },
    categoryName: String, 
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = mongoose.model('Product', productSchema);