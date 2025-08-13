import Product from '../models/Product.js';

export const createProduct = async (req, res) => {
  try {
    const { name, category, weight } = req.body;
    const farmerId = req.user.id;

    const product = new Product({
      name,
      category,
      weight,
      farmer: farmerId,
    });
    await product.save();
    res.status(201).json({ message: 'Product created successfully', product });
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error creating product', error: error.message });
  }
};

export const getProducts = async (req, res) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    let products;

    if (userRole === 'wholeseller') {
      // 🔓 Wholeseller can view all products
      products = await Product.find();
    } else if (userRole === 'farmer') {
      // 🔐 Farmer can only view their own products
      products = await Product.find({ farmer: userId });
    } else {
      return res.status(403).json({ message: 'Access denied' });
    }
    res.status(200).json(products);
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error fetching products', error: error.message });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const farmerId = req.user.id;
    const productId = req.params.id;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.farmer.toString() !== farmerId.toString()) {
      return res
        .status(403)
        .json({ message: 'Access denied: Not your product' });
    }

    product.name = req.body.name || product.name;
    product.category = req.body.category || product.category;
    product.weight = req.body.weight || product.weight;
    product.status = req.body.status || product.status;

    await product.save();

    res.status(200).json({ message: 'Product updated successfully', product });
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error updating product', error: error.message });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const farmerId = req.user.id;
    const productId = req.params.id;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.farmer.toString() !== farmerId.toString()) {
      return res
        .status(403)
        .json({ message: 'Access denied: Not your product' });
    }

    await product.deleteOne();
    res.status(200).json({ message: 'Product deleted successfully' });
  } catch (error) {
    res
      .status(500)
      .json({ message: 'Error deleting product', error: error.message });
  }
};
