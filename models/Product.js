const mongoose = require('mongoose');

const historySchema = new mongoose.Schema({
    quantityReduced: { type: Number, required: true },
    buyerName: { type: String, required: true },
    date: { type: Date, default: Date.now }
});

const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    category: { type: String, default: '' }, // Added category field
    price: { type: Number, default: 0 },     // Changed from required: true to default: 0
    quantity: { type: Number, required: true, default: 0 },
    userEmail: { type: String, required: true },
    history: [historySchema]
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);