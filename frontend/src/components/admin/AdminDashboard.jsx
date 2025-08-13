import React, { useEffect, useState } from 'react';
import instance from '../../utilities/axios';
import { useNavigate } from 'react-router';

const AdminDashboard = () => {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingPrice, setEditingPrice] = useState('');

  const navigate = useNavigate();

  // Delivery rate state
  const [deliveryRate, setDeliveryRate] = useState('');
  const [isEditingRate, setIsEditingRate] = useState(false);

  const fetchConfig = async () => {
    try {
      const res = await instance.get('/api/admin/');
      setConfig(res.data);
      setDeliveryRate(res.data.deliveryRatePerKm || '');
    } catch (err) {
      console.error('Error fetching admin config:', err);
      alert('Failed to load admin config');
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!category.trim() || !price) {
      alert('Please fill all fields');
      return;
    }

    const exists = config?.categoryPrices.some(
      (c) => c.category.toLowerCase() === category.trim().toLowerCase()
    );

    if (exists) {
      alert('This category already exists. Please edit its price instead.');
      return;
    }

    try {
      await instance.post('/api/admin/set-min-price', {
        category: category.trim(),
        minPricePerKg: Number(price),
      });
      setCategory('');
      setPrice('');
      fetchConfig();
    } catch (err) {
      console.error('Error setting category price:', err);
      alert('Failed to set price');
    }
  };

  const handleEditClick = (item) => {
    setEditingId(item._id);
    setEditingPrice(item.minPricePerKg);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/admin/login');
  };

  const handleSaveClick = async (categoryName) => {
    try {
      await instance.put('/api/admin/update-min-price', {
        category: categoryName,
        minPricePerKg: Number(editingPrice),
      });
      setEditingId(null);
      fetchConfig();
    } catch (err) {
      console.error('Error updating price:', err);
      alert('Failed to update price');
    }
  };

  const handleUpdateDeliveryRate = async () => {
    try {
      await instance.put('/api/admin/update-delivery-rate', {
        rate: Number(deliveryRate),
      });
      setIsEditingRate(false);
      fetchConfig();
    } catch (err) {
      console.error('Error updating delivery rate:', err);
      alert('Failed to update delivery rate');
    }
  };

  useEffect(() => {
    fetchConfig();
  }, []);

  if (loading) return <p className='p-4'>Loading...</p>;
  if (!config) return <p className='p-4 text-red-500'>No config found</p>;

  return (
    <div className='p-6 max-w-3xl mx-auto'>
      <h2 className='text-xl font-semibold mb-4'>Admin Configuration</h2>
      <button className='btn btn-error' onClick={handleLogout}>
        Logout
      </button>

      {/* Delivery Rate Section */}
      <div className='mb-6 border p-4 rounded-lg bg-gray-50'>
        <h3 className='font-medium mb-2'>Delivery Rate per Km</h3>
        {isEditingRate ? (
          <div className='flex gap-2 items-center'>
            <input
              type='number'
              className='input input-bordered w-32'
              value={deliveryRate}
              onChange={(e) => setDeliveryRate(e.target.value)}
            />
            <button
              onClick={handleUpdateDeliveryRate}
              className='btn btn-success btn-sm'
            >
              Save
            </button>
            <button
              onClick={() => {
                setIsEditingRate(false);
                setDeliveryRate(config.deliveryRatePerKm);
              }}
              className='btn btn-ghost btn-sm'
            >
              Cancel
            </button>
          </div>
        ) : (
          <div className='flex gap-2 items-center'>
            <span className='text-lg font-semibold'>{deliveryRate}</span>
            <button
              onClick={() => setIsEditingRate(true)}
              className='btn btn-outline btn-sm'
            >
              Edit
            </button>
          </div>
        )}
      </div>

      {/* Add Category Form */}
      <form onSubmit={handleAddCategory} className='mb-6 flex gap-4 items-end'>
        <div className='flex flex-col'>
          <label className='text-sm font-medium mb-1'>Category</label>
          <input
            type='text'
            className='input input-bordered'
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder='e.g., Fruits'
          />
        </div>
        <div className='flex flex-col'>
          <label className='text-sm font-medium mb-1'>Min Price per Kg</label>
          <input
            type='number'
            className='input input-bordered'
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder='e.g., 500'
          />
        </div>
        <button type='submit' className='btn btn-primary'>
          Add
        </button>
      </form>

      {/* Category Table */}
      <table className='table w-full border border-gray-300'>
        <thead>
          <tr className='bg-gray-100'>
            <th className='p-2 border'>Category</th>
            <th className='p-2 border'>Min Price per Kg</th>
            <th className='p-2 border'>Actions</th>
          </tr>
        </thead>
        <tbody>
          {config.categoryPrices.map((item) => (
            <tr key={item._id}>
              <td className='p-2 border capitalize'>{item.category}</td>
              <td className='p-2 border'>
                {editingId === item._id ? (
                  <input
                    type='number'
                    className='input input-bordered input-sm w-24'
                    value={editingPrice}
                    onChange={(e) => setEditingPrice(e.target.value)}
                  />
                ) : (
                  item.minPricePerKg
                )}
              </td>
              <td className='p-2 border'>
                {editingId === item._id ? (
                  <>
                    <button
                      className='btn btn-success btn-xs mr-2'
                      onClick={() => handleSaveClick(item.category)}
                    >
                      Save
                    </button>
                    <button
                      className='btn btn-ghost btn-xs'
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    className='btn btn-outline btn-xs'
                    onClick={() => handleEditClick(item)}
                  >
                    Edit
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminDashboard;
