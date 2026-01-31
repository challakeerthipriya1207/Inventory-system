const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); 
app.use(express.json());

// --- Routes ---
const orderRoutes = require('./routes/orderRoutes');
const productRoutes = require('./routes/productRoutes'); // <--- NEW IMPORT
const authRoutes = require('./routes/authRoutes');
app.use('/api/orders', orderRoutes);
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);

// Health Check
app.get('/', (req, res) => {
    res.json({ message: "Backend is Running!" });
});

// Error Handler (Must be last)
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});