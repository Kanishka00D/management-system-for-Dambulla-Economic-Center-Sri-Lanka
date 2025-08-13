import React, { useState } from 'react';
import axios from 'axios';
import instance from '../../utilities/axios';
import { Link, useNavigate } from 'react-router';
import backgroundImage from '../../assets/background.webp';
import { toast } from 'react-toastify';

const FarmerRegister = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await instance.post('/api/auth/register', {
        ...formData,
        role: 'farmer',
      });

      toast.success('Registration successful!');
      setFormData({ name: '', email: '', password: '' });
      setTimeout(() => {
        navigate('/login');
      }, 1500);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className='flex justify-center items-center h-screen bg-center bg-cover'
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className=' w-full max-w-md p-8 shadow-xl bg-base-100 rounded-lg'>
        <h2 className='text-2xl font-bold mb-6 text-center'>
          Register as a Farmer
        </h2>

        <form onSubmit={handleSubmit} className='space-y-4'>
          <div className='form-control'>
            <label className='label'>
              <span className='label-text'>Name</span>
            </label>
            <br></br>
            <input
              type='text'
              name='name'
              className='input input-bordered w-full'
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className='form-control'>
            <label className='label'>
              <span className='label-text'>Email</span>
            </label>
            <br></br>
            <input
              type='email'
              name='email'
              className='input input-bordered w-full'
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className='form-control'>
            <label className='label'>
              <span className='label-text'>Password</span>
            </label>
            <input
              type='password'
              name='password'
              className='input input-bordered w-full'
              value={formData.password}
              onChange={handleChange}
              required
            />
            <div className='text-center mt-5'>
              <Link to='/login' className=' text-secondary'>
                Already have an account? Click here!
              </Link>
            </div>
          </div>

          <button
            type='submit'
            className='btn btn-primary w-full'
            disabled={loading}
          >
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default FarmerRegister;
