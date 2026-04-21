const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    quantity: Number,
    status: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    brand: {
        type: String,   
        required: true,
        trim: true    
    },
    inStock: {
        type: Boolean,
        default: true
    }
});

module.exports = mongoose.model("Item", itemSchema);    
    