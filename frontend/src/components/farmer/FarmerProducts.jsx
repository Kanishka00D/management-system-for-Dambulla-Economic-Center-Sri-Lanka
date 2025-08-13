import React, { useEffect, useState } from 'react';
import instance from '../../utilities/axios';
import { toast } from 'react-toastify';

const ProductDashboard = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    weight: '',
  });
  const [editingProductId, setEditingProductId] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await instance.get('/api/products');
      setProducts(res.data);
    } catch (err) {
      alert('Error fetching products');
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await instance.get('/api/admin');
      if (res.data?.categoryPrices) {
        setCategories(res.data.categoryPrices);
      }
    } catch (err) {
      alert('Error fetching categories');
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProductId) {
        const updated = await instance.put(
          `/api/products/${editingProductId}`,
          formData
        );
        setProducts((prev) =>
          prev.map((p) => (p._id === editingProductId ? updated.data : p))
        );
        toast.success('Product updated');
      } else {
        const created = await instance.post('/api/products', formData);
        setProducts((prev) => [...prev, created.data]);
        toast.success('Product created');
      }
      setFormData({ name: '', category: '', weight: '' });
      setEditingProductId(null);
    } catch (err) {
      toast.error('Error submitting product');
    }
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      category: product.category,
      weight: product.weight,
    });
    setEditingProductId(product._id);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure to delete?')) {
      try {
        await instance.delete(`/api/products/${id}`);
        setProducts((prev) => prev.filter((p) => p._id !== id));
      } catch {
        alert('Error deleting product');
      }
    }
  };

  return (
    <div className='p-6 max-w-6xl mx-auto'>
      <h1 className='text-2xl font-bold mb-4'>
        {editingProductId ? 'Edit Product' : 'Add Product'}
      </h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className='bg-base-300 p-4 shadow rounded mb-6 grid grid-cols-1 md:grid-cols-4 gap-4'
      >
        <input
          name='name'
          value={formData.name}
          onChange={handleChange}
          placeholder='Product Name'
          className='p-2 border rounded'
          required
        />
        <select
          name='category'
          value={formData.category}
          onChange={handleChange}
          className='p-2 border rounded'
          required
        >
          <option value=''>Select Category</option>
          {categories.map((cat) => (
            <option key={cat._id} value={cat.category}>
              {cat.category}
            </option>
          ))}
        </select>
        <input
          name='weight'
          value={formData.weight}
          onChange={handleChange}
          placeholder='Weight (kg)'
          className='p-2 border rounded'
          type='number'
          required
        />
        <button
          type='submit'
          className='bg-green-600 text-white px-4 py-2 rounded'
        >
          {editingProductId ? 'Update' : 'Create'}
        </button>
      </form>

      {/* Product Cards */}
      <h2 className='text-xl font-semibold mb-4'>Your Products</h2>
      {products.length === 0 ? (
        <p className='text-gray-500 text-center'>No products found</p>
      ) : (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
          {products.map((prod) => (
            <div
              key={prod._id}
              className='bg-base-300 shadow rounded-lg p-4 flex flex-col justify-between'
            >
              <div>
                <h3 className='text-lg font-bold mb-1'>{prod.name}</h3>
                <p className='text-sm text-gray-600'>
                  Category: {prod.category}
                </p>
                <p className='text-sm text-gray-600'>
                  Weight: {prod.weight} kg
                </p>
                <p className='text-sm mt-1'>
                  Status: {prod.status || 'pending'}
                </p>
              </div>
              <div className='mt-4 flex gap-2'>
                <button
                  onClick={() => handleEdit(prod)}
                  className='bg-blue-500 text-white px-3 py-1 rounded'
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(prod._id)}
                  className='bg-red-600 text-white px-3 py-1 rounded'
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductDashboard;
