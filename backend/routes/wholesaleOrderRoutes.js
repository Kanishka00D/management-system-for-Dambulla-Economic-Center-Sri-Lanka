import express from 'express';
import {
  createWholesaleOrder,
  getAllTransporters,
  setDeliveryWholeOrder,
  updateDeliveryStatus,
  viewWholesaleOrder,
} from '../controllers/wholesaleOrderController.js';
import protect from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post(
  '/wholesale-order/:id',
  protect(['wholeseller']),
  createWholesaleOrder
);
router.get(
  '/wholesale-order',
  protect(['wholeseller', 'farmer', 'transporter']),
  viewWholesaleOrder
);
router.post(
  '/wholesale-order/:id/set-delivery',
  protect(['farmer']),
  setDeliveryWholeOrder
);

router.get(
  '/wholesale-order/:id/set-delivery',
  protect(['farmer']),
  getAllTransporters
);
router.patch(
  '/wholesale-order/:id/update-delivery-status',
  protect(['transporter']),
  updateDeliveryStatus
);
export default router;
