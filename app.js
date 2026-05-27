const express = require('express');
const connectDB = require('./app/config/db');
const path=require('path')
const fs=require('fs')
const userRoutes = require('./app/router/userRoutes');
const categoryRoutes = require('./app/router/categoryRoutes');
const subcategoryRoutes = require('./app/router/SubCategoryRoutes');
const productRoutes = require('./app/router/productRoutes');
const dashboardRoutes = require('./app/router/dashboardRoutes');
const app = express();


connectDB();
app.use(express.json());



// ========== static ================
app.use(express.static('public'));
app.use('uploads',express.static(path.join(__dirname,'/uploads')))
app.use('/uploads',express.static('uploads'))

// API Routes
app.use('/api/user', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/sub-categories', subcategoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/dashboard', dashboardRoutes);

const PORT = 5009;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
