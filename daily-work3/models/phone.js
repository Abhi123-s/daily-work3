const mongoose = require('mongoose');
const phoneSchema = new mongoose.Schema({
name:        { type: String, required: true },
description: { type: String, default: '' },
price:       { type: Number, required: true, min: 0 }
}, { timestamps: true });   // adds createdAt / updatedAt
module.exports = mongoose.model('Phone', phoneSchema);