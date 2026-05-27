const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { authorizeRoles, protect } = require('../middleware.js/AuthCheck');

// All Roles
router.post('/add',protect,authorizeRoles("Super Admin","User"), productController.addProduct);
router.put('/edit/:id',protect,authorizeRoles("Super Admin","User"), productController.updateProduct);
router.delete('/delete/:id',protect,authorizeRoles("Super Admin","User"), productController.deleteProduct);
router.get('/list', productController.getAllProducts);

module.exports = router;
