
const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();

const Item = require('../models/Item');
const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const uploadToCloudinary = require('../utils/uploadToCloudinary');

// =====================================
// POST: Create Lost or Found Item Report
// With Cloudinary Image Upload
// =====================================

router.post(
  '/report',
  authMiddleware,
  upload.single('image'),
  async (req, res) => {
    try {
      const {
        name,
        category,
        description,
        color,
        location,
        date,
        type
      } = req.body;

      if (!name || !category || !description || !location || !date || !type) {
        return res.status(400).json({
          success: false,
          message: 'Please provide all required item details.'
        });
      }

      if (!['Lost', 'Found'].includes(type)) {
        return res.status(400).json({
          success: false,
          message: 'Type must be Lost or Found.'
        });
      }

      // Upload image to Cloudinary if an image was provided
      let imageUrl = '';

      if (req.file) {
        const uploadResult = await uploadToCloudinary(req.file.buffer);
        imageUrl = uploadResult.secure_url;
      }

      // Create new item
      const newItem = new Item({
        name,
        category,
        description,
        color: color || '',
        location,
        date,
        type,
        image: imageUrl,
        status: 'Active',
        reporter: req.user.id
      });

      const savedItem = await newItem.save();

      res.status(201).json({
        success: true,
        message: `${type} item reported successfully!`,
        item: savedItem
      });

    } catch (error) {
      console.error('Item reporting error:', error);

      res.status(500).json({
        success: false,
        message: 'Server error while reporting item.',
        error: error.message
      });
    }
  }
);


// =====================================
// GET: Retrieve All Items with Search
// and Filtering
// =====================================

router.get('/', async (req, res) => {
  try {
    const { search, type, category, location, status } = req.query;

    const filter = {};

    if (type) filter.type = type;
    if (category) filter.category = category;
    if (location) filter.location = location;
    if (status) filter.status = status;

    if (search) {
      const safeSearch = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      filter.name = {
        $regex: safeSearch,
        $options: 'i'
      };
    }

    const items = await Item.find(filter)
      .populate('reporter', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: items.length,
      items
    });

  } catch (error) {
    console.error('Search items error:', error);

    res.status(500).json({
      success: false,
      message: 'Server error while retrieving items.'
    });
  }
});


// =====================================
// GET: Retrieve Single Item by ID
// =====================================

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID.'
      });
    }

    const item = await Item.findById(id)
      .populate('reporter', 'name email');

    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found.'
      });
    }

    res.status(200).json({
      success: true,
      item
    });

  } catch (error) {
    console.error('Get single item error:', error);

    res.status(500).json({
      success: false,
      message: 'Server error while retrieving item.'
    });
  }
});


// =====================================
// GET: Find Possible Lost and Found Matches
// =====================================

router.get('/matches/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid item ID.'
      });
    }

    const originalItem = await Item.findById(id);

    if (!originalItem) {
      return res.status(404).json({
        success: false,
        message: 'Item not found.'
      });
    }

    const oppositeType =
      originalItem.type === 'Lost' ? 'Found' : 'Lost';

    const possibleMatches = await Item.find({
      _id: { $ne: originalItem._id },
      type: oppositeType,
      category: originalItem.category,
      status: 'Active'
    })
      .populate('reporter', 'name email')
      .sort({ createdAt: -1 });

    const matches = possibleMatches.map((item) => {
      let score = 40;

      if (item.location === originalItem.location) {
        score += 30;
      }

      if (
        originalItem.color &&
        item.color &&
        item.color.toLowerCase() === originalItem.color.toLowerCase()
      ) {
        score += 20;
      }

      if (
        item.name.toLowerCase().includes(originalItem.name.toLowerCase()) ||
        originalItem.name.toLowerCase().includes(item.name.toLowerCase())
      ) {
        score += 10;
      }

      return {
        item,
        matchScore: score
      };
    });

    matches.sort((a, b) => b.matchScore - a.matchScore);

    res.status(200).json({
      success: true,
      originalItem: originalItem.name,
      matchCount: matches.length,
      matches
    });

  } catch (error) {
    console.error('Item matching error:', error);

    res.status(500).json({
      success: false,
      message: 'Server error while finding matches.'
    });
  }
});


// =====================================
// EXPORT ROUTER
// =====================================

module.exports = router;
