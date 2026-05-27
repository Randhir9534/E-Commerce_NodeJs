const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

// All Roles
router.post('/add', categoryController.addCategory);
router.put('/edit/:id', categoryController.updateCategory);
router.delete('/delete/:id', categoryController.deleteCategory);
router.get('/list', categoryController.getAllCategories);

module.exports = router;
