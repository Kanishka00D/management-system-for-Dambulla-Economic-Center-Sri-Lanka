import express from 'express';
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from '../controllers/productController.js';
import protect from '../middlewares/authMiddleware.js';

const router = express.Router();

router.get('/', protect(['farmer', 'wholeseller']), getProducts);
router.post('/', protect(['farmer']), createProduct);
router.put('/:id', protect(['farmer']), updateProduct);
router.delete('/:id', protect(['farmer']), deleteProduct);

export default router;
