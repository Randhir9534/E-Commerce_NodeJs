const express = require('express');
const router = express.Router();
const SubcategoryController = require('../controllers/subcategoryController');

router.post('/add', SubcategoryController.addSubcategory);
router.get('/list', SubcategoryController.getAllSubcategories);
router.put('/edit/:id', SubcategoryController.updateSubcategory);
router.delete('/delete/:id', SubcategoryController.deleteSubcategory);

module.exports = router;
