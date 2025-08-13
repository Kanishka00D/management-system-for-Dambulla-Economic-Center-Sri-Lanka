import AdminConfig from '../models/AdminConfig.js';

export const setCategoryMinPrice = async (req, res) => {
  try {
    const { category, minPricePerKg } = req.body;

    let config = await AdminConfig.findOne();
    if (!config) {
      config = new AdminConfig({
        categoryPrices: [{ category, minPricePerKg }],
      });
    } else {
      const index = config.categoryPrices.findIndex(
        (c) => c.category === category
      );
      if (index > -1) {
        config.categoryPrices[index].minPricePerKg = minPricePerKg;
      } else {
        config.categoryPrices.push({ category, minPricePerKg });
      }
    }

    await config.save();
    res.status(200).json({ message: 'Minimum price set successfully', config });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Set delivery rate per km
export const setDeliveryRate = async (req, res) => {
  try {
    const { rate } = req.body;

    let config = await AdminConfig.findOne();
    if (config) {
      return res.status(400).json({
        message: 'Delivery rate already set. Use update endpoint instead.',
      });
    }

    config = new AdminConfig({ deliveryRatePerKm: rate, categoryPrices: [] });
    await config.save();

    res.status(201).json({ message: 'Delivery rate set successfully', config });
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error setting delivery rate', error: error.message });
  }
};

export const getAdminConfig = async (req, res) => {
  try {
    const config = await AdminConfig.findOne();
    if (!config) {
      return res.status(404).json({ message: 'Admin config not found' });
    }
    res.status(200).json(config);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Edit a specific category's min price
export const updateCategoryMinPrice = async (req, res) => {
  try {
    const { category, minPricePerKg } = req.body;

    const config = await AdminConfig.findOne();
    if (!config) {
      return res.status(404).json({ message: 'Admin config not found' });
    }

    const index = config.categoryPrices.findIndex(
      (c) => c.category === category
    );
    if (index > -1) {
      config.categoryPrices[index].minPricePerKg = minPricePerKg;
      await config.save();
      return res
        .status(200)
        .json({ message: 'Category price updated', config });
    }

    res.status(404).json({ message: 'Category not found' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateDeliveryRate = async (req, res) => {
  try {
    const { rate } = req.body;

    const config = await AdminConfig.findOne();
    if (!config) {
      return res.status(404).json({ message: 'Admin config not found' });
    }

    config.deliveryRatePerKm = rate;
    await config.save();

    res
      .status(200)
      .json({
        message: 'Delivery rate updated',
        rate: config.deliveryRatePerKm,
      });
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error updating delivery rate', error: error.message });
  }
};
