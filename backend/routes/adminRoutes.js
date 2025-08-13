// routes/adminRoutes.js
import express from 'express';
import {
  getAdminConfig,
  setCategoryMinPrice,
  setDeliveryRate,
  updateCategoryMinPrice,
  updateDeliveryRate,
} from '../controllers/adminController.js';
import protect from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', getAdminConfig);
router.post('/set-min-price', protect(['admin']), setCategoryMinPrice);
router.put('/update-min-price', protect(['admin']), updateCategoryMinPrice);
router.post('/set-delivery-rate', protect(['admin']), setDeliveryRate);
router.put('/update-delivery-rate', protect(['admin']), updateDeliveryRate);

export default router;
