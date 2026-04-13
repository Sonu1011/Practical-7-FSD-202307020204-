const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { body, validationResult } = require('express-validator');
const Product = require('../models/Product');
const auth = require('../middleware/authMiddleware');

const router = express.Router();
const uploadsDir = path.join(__dirname, '..', 'uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/\s+/g, '-');
    cb(null, `${Date.now()}-${safeName}`);
  },
});

const upload = multer({ storage });

router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch products.' });
  }
});

router.post(
  '/',
  auth,
  upload.single('image'),
  [
    body('name').notEmpty().withMessage('Product name is required.'),
    body('price')
      .isFloat({ gt: 0 })
      .withMessage('Price must be greater than zero.'),
  ],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    if (!req.file) {
      return res.status(400).json({ message: 'Product image is required.' });
    }

    try {
      const product = new Product({
        name: req.body.name,
        price: Number(req.body.price),
        image: `/uploads/${req.file.filename}`,
      });

      await product.save();

      return res.status(201).json(product);
    } catch (error) {
      return res.status(500).json({ message: 'Failed to add product.' });
    }
  }
);

module.exports = router;
