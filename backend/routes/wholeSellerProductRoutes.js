import express from 'express';
import {
  getWholesellerProducts,
  updateWholesellerProduct,
} from '../controllers/wholesaleProductController.js';
import protect from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/products', protect(['wholeseller']), getWholesellerProducts);
router.post(
  '/products/:id',
  protect(['wholeseller']),
  updateWholesellerProduct
);

export default router;
