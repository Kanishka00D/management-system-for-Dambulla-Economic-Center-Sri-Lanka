// src/pages/wholeseller/WholesellerOrderForm.jsx
import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import instance from '../../utilities/axios';

const WholesellerOrderForm = () => {
  const { id } = useParams(); // productId from URL
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    pricePerKg: '',
    weight: '',
    startTime: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await instance.post(`api/wholesale/wholesale-order/${id}`, formData);
      alert('Wholesale order created successfully!');
      navigate('/wholeseller-orders');
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating order');
    }
  };

  return (
    <div className='p-6 max-w-md mx-auto'>
      <h2 className='text-xl font-semibold mb-4'>Create Wholesale Order</h2>
      <form onSubmit={handleSubmit} className='space-y-4'>
        <div>
          <label className='block font-medium'>Price per Kg</label>
          <input
            type='number'
            name='pricePerKg'
            value={formData.pricePerKg}
            onChange={handleChange}
            className='input input-bordered w-full'
            required
          />
        </div>

        <div>
          <label className='block font-medium'>Weight (kg)</label>
          <input
            type='number'
            name='weight'
            value={formData.weight}
            onChange={handleChange}
            className='input input-bordered w-full'
            required
          />
        </div>

        <div>
          <label className='block font-medium'>Start Time</label>
          <input
            type='datetime-local'
            name='startTime'
            value={formData.startTime}
            onChange={handleChange}
            className='input input-bordered w-full'
            required
          />
        </div>

        <button type='submit' className='btn btn-primary w-full'>
          Submit Order
        </button>
      </form>
    </div>
  );
};

export default WholesellerOrderForm;
