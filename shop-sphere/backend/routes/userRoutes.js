// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const {
  updateUserProfile,
  getAllUsers,
  getDashboardStats,
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.put('/profile', protect, updateUserProfile);
router.get('/', protect, admin, getAllUsers);
router.get('/stats', protect, admin, getDashboardStats);

module.exports = router;
