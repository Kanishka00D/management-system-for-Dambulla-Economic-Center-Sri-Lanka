import express from 'express';
import {
  login,
  register,
  updateProfile,
} from '../controllers/authController.js';
import protect from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/register', register); // register user
router.post('/login', login);
router.put(
  '/profile',
  protect(['farmer', 'buyer', 'wholeseller', 'admin']),
  updateProfile
);

export default router;
