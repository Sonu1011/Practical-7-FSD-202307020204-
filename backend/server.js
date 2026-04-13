const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_practical';

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/', (req, res) => {
  res.json({
    message: 'API Running',
    status: 'ok',
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

app.post('/api/payment', (req, res) => {
  const amount = Number(req.body.amount);

  if (Number.isFinite(amount) && amount > 0) {
    return res.json({
      status: 'success',
      amount,
      message: 'Payment processed successfully.',
    });
  }

  return res.status(400).json({
    status: 'failed',
    message: 'Amount must be greater than zero.',
  });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected');
    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  });
