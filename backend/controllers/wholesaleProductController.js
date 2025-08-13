import WholesellerProduct from '../models/WholesellerProduct.js';

export const getWholesellerProducts = async (req, res) => {
  try {
    const wholesellerId = req.user.id;

    const products = await WholesellerProduct.find({
      wholeseller: wholesellerId,
    }).sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

export const updateWholesellerProduct = async (req, res) => {
  try {
    const productId = req.params.id;
    const wholesellerId = req.user.id;
    const { productName, price, description } = req.body;

    const product = await WholesellerProduct.findById(productId);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (product.wholeseller.toString() !== wholesellerId) {
      return res
        .status(403)
        .json({ message: 'Access denied: Not your product' });
    }

    // Update fields
    product.ProductName = productName || product.ProductName;
    product.description = description || product.description;
    product.price = price || product.price;

    await product.save();

    res.status(200).json({ message: 'Product updated successfully', product });
  } catch (error) {
    console.error('Error updating wholeseller product:', error);
    res
      .status(500)
      .json({ message: 'Internal server error', error: error.message });
  }
};
