
const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  category: {
    type: String,
    required: true,
    enum: [
      'Accessories',
      'Electronics',
      'Books & Stationery',
      'Personal Items',
      'Clothing',
      'Other'
    ]
  },

  description: {
    type: String,
    required: true,
    trim: true
  },

  color: {
    type: String,
    trim: true,
    default: ''
  },

  location: {
    type: String,
    required: true,
    enum: [
      'Central Library',
      'Canteen',
      'Computer Lab 2',
      'Humanities Block',
      'Sports Ground',
      'Design Studio',
      'Main Block'
    ]
  },

  date: {
    type: Date,
    required: true
  },

  type: {
    type: String,
    required: true,
    enum: ['Lost', 'Found']
  },

  status: {
    type: String,
    enum: ['Active', 'Claimed', 'Recovered'],
    default: 'Active'
  },

  image: {
    type: String,
    default: ''
  },

  reporter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);
