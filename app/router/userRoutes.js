const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { authorizeRoles, protect } = require('../middleware.js/AuthCheck');

// Super Admin and Admin
router.post('/add',protect,authorizeRoles("Super Admin"), userController.addUser);
router.post('/login',userController.login)
router.put('/edit/:id',protect,authorizeRoles("Super Admin","Admin"), userController.updateUser);
router.put('/status/:id',protect,authorizeRoles("Super Admin","Admin"), userController.toggleUserStatus);
router.delete('/delete/:id',protect,authorizeRoles("Super Admin","Admin"), userController.deleteUser);

module.exports = router;
