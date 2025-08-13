import Product from '../models/Product.js';
import WholesaleOrder from '../models/WholesaleOrder.js';
import User from '../models/User.js';
import WholesellerProduct from '../models/WholesellerProduct.js';
import AdminConfig from '../models/AdminConfig.js';

export const createWholesaleOrder = async (req, res) => {
  try {
    const productId = req.params.id;
    const { pricePerKg, weight, startTime } = req.body;
    const wholesellerId = req.user.id;
    const role = req.user.role;

    if (role !== 'wholeseller') {
      return res
        .status(403)
        .json({ message: 'Access denied: Not a wholeseller' });
    }

    const product = await Product.findById(productId);
    if (!product || product.status === 'sold') {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.weight < weight) {
      return res
        .status(400)
        .json({ message: 'Not enough product weight available' });
    }

    const start = new Date(startTime);
    const end = new Date(start.getTime() + 30 * 60 * 1000); // 30 minutes later

    const overlappingSlot = await WholesaleOrder.findOne({
      wholeseller: wholesellerId,
      $or: [{ startTime: { $lt: end }, endTime: { $gt: start } }],
    });

    if (overlappingSlot) {
      return res
        .status(400)
        .json({ message: 'Delivery slot overlaps with an existing booking' });
    }

    const config = await AdminConfig.findOne();
    if (!config) {
      return res.status(500).json({ message: 'Admin config not found' });
    }

    const categoryConfig = config.categoryPrices.find(
      (c) => c.category === product.category
    );

    if (!categoryConfig) {
      return res
        .status(400)
        .json({ message: 'No price rule for this category' });
    }

    if (pricePerKg < categoryConfig.minPricePerKg) {
      return res.status(400).json({
        message: `Minimum price for ${product.category} is Rs. ${categoryConfig.minPricePerKg} per kg`,
      });
    }

    const totalPrice = pricePerKg * weight;

    const newOrder = new WholesaleOrder({
      product: productId,
      pricePerKg,
      weight,
      totalPrice,
      wholeseller: wholesellerId,
      startTime: start,
      endTime: end,
    });

    await newOrder.save();

    product.weight -= weight;
    if (product.weight <= 0) {
      product.status = 'sold';
      product.weight = 0;
    }

    await product.save();

    const wholesellerProduct = new WholesellerProduct({
      ProductName: product.name,
      category: product.category,
      quantityKg: weight,
      fromCity: '',
      description: '',
      status: 'pending',
      wholeseller: wholesellerId,
      wholesaleOrder: newOrder._id,
    });
    await wholesellerProduct.save();

    res.status(201).json({
      message: 'Wholesale order created successfully',
      order: newOrder,
    });
  } catch (error) {
    console.error('Error creating wholesale order:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const viewWholesaleOrder = async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;

    let wholesaleOrders;

    if (role === 'wholeseller') {
      wholesaleOrders = await WholesaleOrder.find({ wholeseller: userId })
        .populate({
          path: 'product',
          select: 'name category weight farmer',
          populate: {
            path: 'farmer',
            select: 'name _id email',
          },
        })
        .populate('wholeseller', 'name email')
        .populate('transporter', 'name email');
    } else if (role === 'farmer') {
      // Get all orders and populate product -> farmer
      const allOrders = await WholesaleOrder.find()
        .populate({
          path: 'product',
          select: 'name category weight farmer',
          populate: {
            path: 'farmer',
            select: 'name _id email',
          },
        })
        .populate('wholeseller', 'name email')
        .populate('transporter', 'name email');

      // Filter orders where the farmer is the current user
      wholesaleOrders = allOrders.filter(
        (order) =>
          order.product &&
          order.product.farmer &&
          order.product.farmer._id.toString() === userId
      );
    } else if (role === 'transporter') {
      wholesaleOrders = await WholesaleOrder.find({ transporter: userId })
        .populate({
          path: 'product',
          select: 'name category weight farmer',
          populate: {
            path: 'farmer',
            select: 'name _id email',
          },
        })
        .populate('wholeseller', 'name email')
        .populate('transporter', 'name email');
    } else {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.status(200).json(wholesaleOrders);
  } catch (error) {
    console.error('Error fetching wholesale orders:', error);
    res.status(500).json({
      message: 'Error fetching wholesale orders',
      error: error.message,
    });
  }
};

export const getAllTransporters = async (req, res) => {
  try {
    const transporters = await User.find({ role: 'transporter' });
    res.status(200).json(transporters);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching transporters' });
  }
};

export const setDeliveryWholeOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    const { transporterId, useOwnTransport, startCity, distance } = req.body;
    const farmerId = req.user.id;

    const order = await WholesaleOrder.findById(orderId).populate('product');
    if (!order) {
      return res.status(404).json({ message: 'Wholesale order not found' });
    }

    if (order.product.farmer.toString() !== farmerId) {
      return res.status(403).json({ message: 'Access denied: Not the farmer' });
    }

    const config = await AdminConfig.findOne();
    const perKmRate = config.deliveryRatePerKm;
    const deliveryCost = distance * perKmRate;

    if (!useOwnTransport) {
      const transporter = await User.findById(transporterId);
      if (!transporter || transporter.role !== 'transporter') {
        return res.status(400).json({
          message: 'Transporter not found or invalid role',
        });
      }
      order.transporter = transporterId;
    } else {
      order.transporter = null;
    }

    order.useOwnTransport = useOwnTransport;

    order.delivery = {
      startCity,
      endCity: 'Dambulla',
      distance,
      deliveryCost,
      paid: true,
    };

    await order.save();

    // Update fromCity in WholesellerProduct
    await WholesellerProduct.findOneAndUpdate(
      { wholesaleOrder: orderId },
      { fromCity: startCity }
    );

    res.status(200).json({
      message: 'Delivery details set successfully',
      order,
    });
  } catch (error) {
    console.error('Error setting delivery:', error);
    res.status(500).json({
      message: 'Error setting delivery for wholesale order',
      error: error.message,
    });
  }
};

export const updateDeliveryStatus = async (req, res) => {
  try {
    const orderId = req.params.id;
    const { status } = req.body;
    const transporterId = req.user.id;

    const validStatuses = ['accepted', 'collected', 'in transit', 'delivered'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const order = await WholesaleOrder.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Wholesale order not found' });
    }

    if (order.transporter.toString() !== transporterId) {
      return res
        .status(403)
        .json({ message: 'Access denied: Not the transporter' });
    }

    order.status = status;
    order.statusTimestamps = {
      ...order.statusTimestamps,
      [status]: new Date(),
    };
    await order.save();
    res.status(200).json({
      message: `Delivery status updated to ${status}`,
    });

    if (status === 'delivered') {
      await WholesellerProduct.findOneAndUpdate(
        { wholesaleOrder: orderId },
        { status: 'available' }
      );
    }
  } catch (error) {
    res.status(500).json({
      message: 'Error updating delivery status',
      error: error.message,
    });
  }
};
